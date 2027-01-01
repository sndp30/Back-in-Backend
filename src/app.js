const express = require("express");
const app = express();

app.use(express.json());

app.get("/about",(req,res)=>{
    res.send("this is about page");
})

app.get("/support",(req,res)=>{
    res.send("this is support page");
})

app.get("/contact",(req,res)=>{
    res.send("this is contact page");
})

app.get("/home",(req,res)=>{
    res.send("this is home page");
})

module.exports = app;
