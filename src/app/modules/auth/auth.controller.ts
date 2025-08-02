import  httpStatus from 'http-status-codes';
import { NextFunction, Request, Response } from "express";
import { catchAsync } from "../../utils/catchAsync";
import { AuthServices } from "./auth.service";
import { sendResponse } from "../../utils/sendResponse";

// eslint-disable-next-line @typescript-eslint/no-unused-vars
const credentialsLoginForRider = catchAsync(async(req:Request,res:Response,next:NextFunction)=>{

    const loginInfo = await AuthServices.credentialsLoginForRider(req.body)

    sendResponse(res,{
        success:true,
        statusCode:httpStatus.OK,
        message:"User Logged In Successfully",
        data:loginInfo,
    })
})
// eslint-disable-next-line @typescript-eslint/no-unused-vars
const credentialsLoginForDriver = catchAsync(async(req:Request,res:Response,next:NextFunction)=>{

    const loginInfo = await AuthServices.credentialsLoginForDriver(req.body)

    sendResponse(res,{
        success:true,
        statusCode:httpStatus.OK,
        message:"User Logged In Successfully",
        data:loginInfo,
    })
})
export const AuthControllers = {
    credentialsLoginForRider,
    credentialsLoginForDriver
}