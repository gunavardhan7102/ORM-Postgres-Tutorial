import bcrypt from "bcryptjs"
import {db} from '../db/connect.js'
import jwt from 'jsonwebtoken'



class AuthService{
   static registerUser = async(username:string, email:string, password:string) => {
const hashPassword = await bcrypt.hash(password, 10)
const data = await db.orm.public.User.create({
    name: username,
    email: email,
    password: hashPassword,
    createdAt: new Date(),
    updatedAt: new Date()
})
return data
    }

static findUserbyEmail = async(email:string) => {
const data = await db.orm.public.User.where({email:email}).first()
if(!data) throw new Error('User does not exists');
return data
}


static loginservice = async(email:string, password:string) => {
const existingUser = await AuthService.findUserbyEmail(email)
const isMatch = await bcrypt.compare(password,existingUser.password)
if(!isMatch) throw new Error('Entered Password is incorrect')
const token = jwt.sign({id:existingUser.id}, process.env['JWT_SECRET']!, {expiresIn:'1h'})
return token
}


static findUserByIDService = async(id:number) => {
    return await db.orm.public.User.where({id:id}).first()
}

}

export default AuthService