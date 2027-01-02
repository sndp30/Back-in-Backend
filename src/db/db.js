const mongoose = require("mongoose");

async function connectDB(){
    await mongoose.connect("mongodb+srv://sandeepof30_db_user:i8xLGmEQ19xI32vH@backend.n1nychd.mongodb.net/notemanager");
    console.log("connected to db");
    
}


module.exports = connectDB;