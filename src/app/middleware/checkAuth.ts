import { NextFunction, Request, Response } from "express";
import AppError from "../errorHelpers/AppError";
import { verifyToken } from "../utils/jwt";
import { JwtPayload } from "jsonwebtoken";
import { envVars } from "../config/env";

export const checkAuth=(...authRoles:string[])=>async(req:Request,res:Response,next:NextFunction)=>{
    try{
        const accessToken = req.headers.authorization;
        if(!accessToken){
            throw new AppError(403,"No token Recieved");
        }
        
        const verifiedToken = verifyToken(accessToken,envVars.JWT_ACCESS_SECRET) as JwtPayload

        if(!authRoles.includes(verifiedToken.role)){
            throw new AppError(403,"You are not Permitted to view this route!!!")
        }
        req.user = verifiedToken

        console.log("varifiedToken",verifiedToken);
        next()
    }catch(error){
        console.log("jwt error",error);
        next(error)
    }
}