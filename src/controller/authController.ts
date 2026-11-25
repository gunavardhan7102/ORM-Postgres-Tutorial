import bcrypt from 'bcryptjs'
import jwt from 'jsonwebtoken'
import AuthService from '../services/authServices.js'
import { Request, Response } from 'express'
import AuthenticatedRequest from '../utils/types.js'

class AuthController{
    static signUp = async(req:Request, res:Response) => {
try{

const {username, email, password} = req.body
const existingUser = await AuthService.findUserbyEmail(email)
if(existingUser){
    res.status(400).json({"msg":"The user already exists"})
}
else{
  const data =  await AuthService.registerUser(username, email, password)
  res.status(201).json(data)
}

}catch(e){
    res.status(400).json({"msg":`Registration failed due to ${e}`})
}
    }


static login = async(req:Request, res:Response) => {
    try{
const {email, password} = req.body
const token = await AuthService.loginservice(email, password)
res.status(200).json({token})
    }catch(e){
res.status(400).json({"msg":`Login failed due to ${e}`})
    }  
}


static getUserById = async(req:AuthenticatedRequest, res:Response) => {
    try{
const user = req.user
if(!user) throw new Error('Access Denied')
    const userId = Number(req.params.id)
const foundUser = await AuthService.findUserByIDService(userId)
if(!foundUser) return res.status(404).json({"msg":"User not found"});
res.status(200).json({foundUser})
    }
catch(e){
    res.status(400).json({"msg":`Failed due to ${e}`})
}

}


}


export default AuthController