//server ko create kr rhe hai app.js mai ham(ye method use hoga production level pr ki ham server create->app.js  and server strt->index.js)
const express=require('express');

const app=express();

/*  KOI BI NOTE JO USER LIKHEGA USME KYA KYA HOGA  
NOTE={
    title:"note1",
    description:"this is my first note",
    }
*/

app.use(express.json());//ye middleware hai jo user se data lega aur usko json format mai convert krke dega taki ham usko use kr ske

const notes=[];//user multiple notes likh skta hai to uske liye array banaya hai in form of object array
//user ko note create k liye -->title and description dena hoga(user frontend se dega ip or req bhejega server pr ->post method)

/*POST/notes*/
app.post("/notes",(req,res)=>{
    console.log(req.body);
    notes.push(req.body);//jo bhi user se data aayega usko notes array mai push kr denge
    res.status(201).json({
        message:"note created successfully",
    })  //(201 ->Success ->A successful POST request)
});

/*GET/notes*/
 app.get("/notes",(req,res)=>{
    res.status(200).json({
        message:"all notes retrieved successfully",
        notes:notes
    })//(200 ->Success ->A successful GET request)
 })

/*delete/notes/:index*/   //--->notes tk static part hai fir index dynamic hai toh ham dhyamic part pr colon lgate hai
 app.delete("/notes/:index",(req,res)=>{
    const index=req.params.index;//jo bhi user delete krna chahta hai uska index milega req.params.index se
    delete notes[index];//delete keyword se us index pr jo note hai usko delete kr denge
    res.status(200).json({
        message:"note deleted successfully",
    })
 })

 /*PATCH/notes/:index*/
 app.patch("/notes/:index",(req,res)=>{
    const index=req.params.index;

    const description=req.body.description;

    notes[index].description=description;

    res.status(200).json({
        message:"note updated successfully"
    })
 })
  
module.exports=app;


QWRoP0LeWuJxKIDp