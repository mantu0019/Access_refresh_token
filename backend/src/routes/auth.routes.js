import express from "express";
import { registerController, loginController,getAccessTokenController } from "../controller/auth.controller.js"; 
const authRouter = express.Router();



authRouter.post("/register",registerController)
authRouter.post("/login",loginController)
authRouter.get("/get-accessToken",getAccessTokenController)



export default authRouter;