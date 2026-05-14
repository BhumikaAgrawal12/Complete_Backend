const mongoose=require("mongoose");

async function connectDB(){
    await mongoose.connect("mongodb+srv://Bhumi:QWRoP0LeWuJxKIDp@complete-backend.d3z3brd.mongodb.net/halley")
        //this method conects server with database   /*   halley ->ye ek datanase ka naam hai jo agr exist ni kr rha toh mongoose.connect usse create krdega khud se or connect krdega uske sath  */ 
        console.log("connected to database");
}

module.exports=connectDB;
