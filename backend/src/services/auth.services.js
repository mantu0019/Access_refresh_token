import userModel from "../models/user.modelSchema.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken"
import {
  generateAccessToken,
  generateRefreshToken,
} from "../utils/generateToken.js";

export let registerService = async (data,res) => {
  try {
    let { name, email, password } = data;

    if (!email || !password)
      return res.status(400).json({
        message: "all fields are required",
      });

    const Existed = await userModel.findOne({
      email,
    });

    if (Existed) {
      return res.status(409).json({
        message: "this email is already exists",
        success: false,
      });
    }

    const hassPass = bcrypt.hashSync(password, 10);

    const newUser = await userModel.create({
      name,
      email,
      password: hassPass,
    });

    const accessToken = generateAccessToken(newUser._id);
    const refreshToken = generateRefreshToken(newUser._id);

    newUser.refreshToken = refreshToken;
    await newUser.save();



    return { accessToken, refreshToken, newUser };
  } catch (error) {
    throw new Error(error);
  }
};




export let loginService = async (data,res) => {
  try {
    let { email, password } = data;

    if (!email || !password)
      return res.status(400).json({
        message: "all fields are required",
      });

    const Existed = await userModel.findOne({
      email,
    }) 

    if (!Existed) {
      return res.status(409).json({
        message: "data not found",
        success: false,
      });
    }

    const hassPass = await bcrypt.compareSync(password, Existed.password);

    if (!hassPass)
      return res.status(401).json({
        message: "invalid credentials",
      });

    const accessToken = generateAccessToken(Existed._id);
    const refreshToken = generateRefreshToken(Existed._id);

     Existed.refreshToken = refreshToken;
      Existed.save();



    return { accessToken, refreshToken,Existed };
  } catch (error) {
    throw new Error(error);
  }
};



export let getAccessTokenService  = async(refreshToken)=>{

  let decode = jwt.verify(refreshToken,process.env.JWT_REFRESH_SECRET)
  
  if(!decode){
    throw new Error("Unauthorized request");
    
  }


  const user = await userModel.findById(decode.id);

   if(refreshToken !== user.refreshToken) throw new Error("Unauthorized request");
   
   let accessToken = generateAccessToken(user._id);
   return accessToken;


} 
