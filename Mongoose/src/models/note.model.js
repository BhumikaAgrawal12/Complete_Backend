const mongoose=require("mongoose");

const noteSchema=new mongoose.Schema({
    title:String,
    description:String
    //age:number,
   // dob:date
}); //schema define kra hai ki hmare database me konsa data store hoga

const noteModel=mongoose.model("note",noteSchema);//model banaya hai jisme noteSchema ko pass kiya hai(make easy to perform operation)

module.exports=noteModel;