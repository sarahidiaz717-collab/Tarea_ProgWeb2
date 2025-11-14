const mongoose = require('mongoose');


const conexion =  async()=>{

    try{
       await mongoose.connect("mongodb+srv://saris22:pWCxTx3iTqmBb7AL@redsocial.p6d3lif.mongodb.net/RedSocial?retryWrites=true&w=majority")

       console.log("Conectado a la base de datos mi blog!!");
    }catch(error)
    {
        console.log(error);
        throw new Error("No se puede conectar a la  base de datos")

    }

}

module.exports = {
    conexion
}