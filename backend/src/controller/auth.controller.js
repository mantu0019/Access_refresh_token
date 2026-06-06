 
import { getAccessTokenService, loginService, registerService } from "../services/auth.services.js";

export const registerController = async (req, res) => {
  const {refreshToken,accessToken,newUser}  = await registerService(req.body,res)

  
  res.cookie("accessToken", accessToken, {
    httpOnly: true,
    sameSite: "lax",
    secure: false,
    maxAge: 10 * 60 * 1000,
  });

  res.cookie("refreshToken", refreshToken, {
    httpOnly: true,
    sameSite: "lax",
    secure: false,
    maxAge: 24 * 60 * 60 * 1000,
  });

  return res.status(201).json({
    message: "user register successfully",
    user: newUser,
  });
};

export const loginController = async (req, res) => {

 const {refreshToken,accessToken,Existed}  = await loginService(req.body,res)

  
  res.cookie("accessToken", accessToken, {
    httpOnly: true,
    sameSite: "lax",
    secure: false,
    maxAge: 10 * 60 * 1000,
  });

  res.cookie("refreshToken", refreshToken, {
    httpOnly: true,
    sameSite: "lax",
    secure: false,
    maxAge: 24 * 60 * 60 * 1000,
  });

  return res.status(201).json({
    message: "login successfully",
    user:Existed
  });





};




export const getAccessTokenController= async (req,res)=>{


    let refreshToken = req.cookies.refreshToken;

if(!refreshToken) return res.status(401).json({
    message:"Unauthorized request"
})
 


    let accessToken = await getAccessTokenService(refreshToken)
   res.cookie("accessToken", accessToken, {
    httpOnly: true,
    sameSite: "lax",
    secure: false,
    maxAge: 10 * 60 * 1000,
  });

     
  res.status(200).json({
    message:"access token is generated"
  })


}