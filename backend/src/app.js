import express from "express";
import cookieParser  from "cookie-parser";
import morgan  from "morgan";
import cors from "cors"
const app = express();
import authRouter from "./routes/auth.routes.js";
import homeRouter from "./routes/home.routes.js";



app.use(cookieParser())

app.use(cors({
    origin:"http://localhost:5173/",
    credentials:true
}))


app.use(morgan("dev"));
app.use(express.json());


app.use("/api/auth",authRouter)

app.use("/api/home",homeRouter)




app.get("/api/auth",(req,res)=>{
    res.status(200).json({
        message:"ok"
    })
})





export default app