import express from "express";
import authMiddileware from "../middleware/auth.middleware.js";


const homeRouter = express.Router();

 homeRouter.get("/",authMiddileware,(req,res)=>{
    res.status(200).json({
        message:"home fetched"
    })
 })





export default homeRouter