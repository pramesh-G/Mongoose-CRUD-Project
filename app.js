const express = require("express");
const pramesh = express();
const exhbs = require("express-handlebars")
const path = require("path")
const dbo = require("./db")
const movieModel = require("./models/movieModel")
const bodyparser = require("body-parser")



dbo.getDataBase();
pramesh.engine("hbs",exhbs.engine({extname:"hbs",layoutsDir:path.join(__dirname,"views"),runtimeOptions:{allowProtoMethodsByDefault:true,allowProtoPropertiesByDefault:true}}))
pramesh.set("view engine","hbs")

pramesh.use(bodyparser.urlencoded({extended:true}))


pramesh.get("/",async(req,res)=>{
    
    let movies = await movieModel.find();

    let message="";
    let edit_movie,edit_id;



    if(req.query.edit_id){
        edit_id=req.query.edit_id;

       edit_movie =  await movieModel.findOne({_id:edit_id})
    }

    if(req.query.delete_id){
        delete_id=req.query.delete_id

       await movieModel.deleteOne({_id:delete_id})
       return res.redirect("/?status=3")
    }

    switch (req.query.status) {
            case "1":
            message="Inserted Successfully" 
            break;

            case "2":
            message="Updated Successfully" 
            break;

             case "3":
            message="Deleted Successfully" 
            break;
    
    
        default:
            break;
    }
    res.render("main",{
        message,
        movies,
        edit_id,
        edit_movie
    })
})

pramesh.post("/store_movie",async(req,res)=>{
   
    const movie = new movieModel({moviename:req.body.moviename,director:req.body.director})
    await movie.save();
    return res.redirect("/?status=1")
})

pramesh.post("/update_movie/:edit_id",async(req,res)=>{
   
    let edit_id=req.params.edit_id;
    await movieModel.findOneAndUpdate({_id:edit_id},{moviename:req.body.moviename,director:req.body.director})
    return res.redirect("/?status=2")

})

pramesh.listen(2000,()=>{
    console.log("running on localhost:2000")
})