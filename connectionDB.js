import mongoose from "mongoose"
const connectDb = async ()=>{
    try{
        await mongoose.connect("mongodb://127.0.0.1:27017/eCom")
        console.log("MongoDB connected successfully");
        
    }catch(err){
        console.log("MongoDB connection failed!!",err.message)
    }
}
export default connectDb
