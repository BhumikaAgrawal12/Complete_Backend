const express = require('express');
const multer=require("multer");
const uploadFile=require("./services/storage.service").uploadFile;//ye function hmne storage.service.js me banaya hai jisme hm image ko upload karte hai imagekit ke through
const postModel=require("./models/post.model");//ye model hmne post.model.js me banaya hai jisme hm post ke liye schema banate hai jisme caption aur image url hota hai

const cors=require("cors");

const app=express();
app.use(cors());
app.use(express.json());

const upload=multer({storage:multer.memoryStorage()});//multer is a middleware that is used to handle multipart/form-data, which is used to upload files. It is written on top of busboy for maximum efficiency. multer adds a body object and a file or files object to the request object. The body object contains the values of the text fields of the form, the file or files object contains the files uploaded via the form.


//api->jo hmari post hai usme image aur caption hai to hm uske liye ek post request banayenge jisme hm image aur caption ko body se lenge
app.post("/create-post",upload.single("image"),async(req,res)=>{
    console.log(req.body);
    console.log(req.file);
    const result=await uploadFile(req.file.buffer);
    const post=await postModel.create({
        image:result.url,
        caption:req.body.caption
    })
    return res.status(201).json({
        message:"post created successfully",
        post:post
    })
});


app.get("/posts",async(req,res)=>{
    const posts=await postModel.find();
    return res.status(200).json({
        message:"posts fetched successfully",
        posts:posts
    })
});
module.exports=app; 
