const mongoose = require("mongoose")



async function getDataBase(){
    

    mongoose.connect("mongodb+srv://jasmine:"+encodeURIComponent('myjas@123')+"@cluster0.w2hkx20.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0/movies")
    .then(()=>console.log("Database connected!"))
    .catch((error)=>console.log("Database connection error!",error))
}

 module.exports ={getDataBase};