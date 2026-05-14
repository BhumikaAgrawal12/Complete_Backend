const express=require("express");
const  app=express();
const noteModel=require("./models/note.model");

//middleware
app.use(express.json());//ye line isliye use krte hai taki hum apne server me json data ko easily access kr ske




//   POST/notes=>create a note
//   GET/notes=>get all notes
//   PATCH/notes/:id=>update a note by id
//   DELETE/notes/:id=>delete a note by id

app.post("/notes",async(req,res)=>{
    const data=req.body;
    await noteModel.create({
        title:data.title,
        description:data.description
    });
    res.status(201).json({
        message:"Note created successfully"
    });
});

app.get("/notes",async(req,res)=>{
    const notes=await noteModel.find();//find->return an array always->return all objects inside  //findOne()->ek particular object return krta hai jo hme search krna hai is not exist then return null
    res.status(200).json({
        message:"Notes fetched successfully",
        notes:notes
    });
});


app.delete("/notes/:id",async(req,res)=>{
    const id=req.params.id;
    await noteModel.findByIdAndDelete({
        _id:id
    });
    res.status(200).json({
        message:"Note deleted successfully"
    });
});

app.patch("/notes/:id",async(req,res)=>{
    const id=req.params.id;
    const description=req.body.description;
    await noteModel.findByIdAndUpdate({_id:id},{description:description});
    res.status(200).json({
        message:"Note updated successfully"
    });
});


module.exports=app;
