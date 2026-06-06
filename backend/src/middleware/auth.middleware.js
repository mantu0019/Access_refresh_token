import jwt from "jsonwebtoken";
import userModel from "../models/user.modelSchema.js";

const authMiddileware = async (req, res, next) => {
  try {
    const accessToken = req.cookies.accessToken;

    if (!accessToken) {
      return res.status(404).json({
        message: "Unauthorized request ",
      });
    }

    const decode = jwt.verify(accessToken, process.env.JWT_ACCESS_SECRET);

    if (!decode)
      return res.status(401).json({
        message: "Unauthorized request ",
      });

    let user = await userModel.findById(decode.id);

    req.user = user;
    next();
  } catch (error) {
    throw new Error("some error from middleware", error);
  }
};


export default authMiddileware