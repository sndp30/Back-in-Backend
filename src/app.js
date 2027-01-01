const express = require("express");
const app = express();

app.use(express.json());

//notes creation app

const notes = [];     //array of objects


app.post('/notes',(req,res)=>{
    notes.push(req.body)
    res.status(201).json({
        message: "note created successfully"
    })
})




module.exports = app;
