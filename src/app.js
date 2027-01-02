const express = require("express");
const app = express();
const noteModel = require("./models/note.model")


app.use(express.json());


app.post("/notes",async (req,res)=>{
    const data = req.body;

    await noteModel.create({
        title: data.title,
        description: data.description
    })

    res.status(201).json({
        msg: "note created successfully"
    })
})

app.get("/notes", async (req,res)=>{

    const notes = await noteModel.find({
        title : "title2"
    })

    res.status(200).json({
        msg : "note fetched.",
        notes: notes
    })
})

app.delete("/notes/:id", async (req,res)=>{
    const id = req.params.id;
    await noteModel.deleteOne({
        _id: id
    })
    res.status(200).json({
        msg: "note deleted successfully"
    })
})

app.patch("/notes/:id", async (req,res)=>{
    const id = req.params.id
    const description = req.body.description
    await noteModel.findOneAndUpdate(
        {_id: id},
        {description: description}
    )

    res.status(200).json({
        msg : "updated note successfully"
    })
})


module.exports = app;