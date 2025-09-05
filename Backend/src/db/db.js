const mongoose=require("mongoose")

async function connectDb(){

try{
    await mongoose.connect(process.env.MONGO_SECRET)
    console.log("Database Connected Successfully");
    

}
catch(err){
    console.log(err);
    
}
}

module.exports=connectDb