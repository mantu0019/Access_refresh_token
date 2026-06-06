import mongoose from "mongoose";
import dotenv from "dotenv";
dotenv.config();


const connectDB = async ()=>{
  try {
    
     await mongoose.connect(process.env.MONGO_URI);
     console.log("connect to database")


  } catch (error) {
    console.log("connecting failed from db",error)
  }


}


export default  connectDB