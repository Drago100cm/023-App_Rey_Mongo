//1.-Requiere Mongose
//2.-Crear la funcion para conectar a la base de datos
//3.-Exportar la funcion (modulo) para usarla en index.js       
const mongoose = require("mongoose");
const conectarDB = async() => {//siempre tiene que ser async
    console.log("desde la funcion Conection, intentando conectar");
    try {
        await mongoose.connect("mongodb://localhost:27017/northwind",{
           // useNewUrlParser: true,
            //useUnifiedTopology: true
        });
        console.log("::: BD Conectada 😀:::");
    } catch (error) {
        console.log("error al conectar a la BD", error);
        throw new Error("Error, no se pudo conectar a la BD 🥲");
    }}
    module.exports = conectarDB;