import { JwtPayload } from "jsonwebtoken";
import { Request } from "express";

interface AuthenticatedRequest extends Request{
    user?: string | JwtPayload
}

export default AuthenticatedRequest