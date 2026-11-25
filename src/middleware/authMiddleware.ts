import { Response, NextFunction } from "express";
import verifytoken from "../utils/jwt.js";
import AuthenticatedRequest from "../utils/types.js";

class AuthMiddleware{
    static authenticate = async(req:AuthenticatedRequest, res:Response, next:NextFunction) => {
const token:string = req.headers.authorization?.replace('Bearer ','') ?? ''
if(!token) return res.status(401).json({"msg":"No token provided"})
const decode = verifytoken(token)
req.user = decode
next()
    }
}

export default AuthMiddleware

//While creating the token we are passing the user ID and here we are decoding the same token and checking it