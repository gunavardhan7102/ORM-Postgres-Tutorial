import jwt from "jsonwebtoken"

const verifytoken = async(token:string) => {
return await jwt.verify(token, process.env['JWT_SECRET']!)
}

export default verifytoken