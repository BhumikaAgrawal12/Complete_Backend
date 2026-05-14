const express=require("express");
const validationMiddleware=require("./middlewares/validation.middleware");

const app=express();

// app.get("/",(req,res)=>{
//     res.status(200).json({message:"hello,world"})
// });

app.post("/register",validationMiddleware.registerUserValidationRukes,(req,res)=>{
    const {username,email,password}=req.body;
});
module.exports=app;

//jest is kaam mai aata hai ki jo b api ham bhjre hai (js k code se) wo shi se kaam krri h ya nhi 