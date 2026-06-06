import mongoose from "mongoose";


const userSchema  = new mongoose.Schema({
    name:{
        type:String
    },
    email:{
        type:String,
        required:[true,"email is required"]
    },
    password:{
        type:String,
        required:[true,"password is required"]
    },
    refreshToken:{
        type:String
    }
    
},{timestamps:true})



const userModel = mongoose.model("users",userSchema)



export default  userModel