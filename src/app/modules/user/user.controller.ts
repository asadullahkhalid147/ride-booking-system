import { NextFunction, Request, Response } from "express";
import httpStatus from "http-status-codes"
import { catchAsync } from "../../utils/catchAsync";
import { sendResponse } from "../../utils/sendResponse";
import { JwtPayload } from "jsonwebtoken";
import { RiderServices } from "./user.service";



// eslint-disable-next-line @typescript-eslint/no-unused-vars
const createUser = catchAsync(async(req:Request,res:Response,next:NextFunction)=>{
    const user = await RiderServices.createUser(req.body);


    sendResponse(res,{
        success:true,
        statusCode:httpStatus.CREATED,
        message:"User Created Successfully",
        data:user,
    })
})
// eslint-disable-next-line @typescript-eslint/no-unused-vars
const updateUser = catchAsync(async(req:Request,res:Response,next:NextFunction)=>{
    const userId = req.params.id;

    // const token = req.headers.authorization
    // const verifiedToken = verifyToken(token as string,envVars.JWT_ACCESS_SECRET)as JwtPayload
    const verifiedToken = req.user
    
    const payload = req.body;
    const user = await RiderServices.updateUser(userId,payload,verifiedToken as JwtPayload);


    sendResponse(res,{
        success:true,
        statusCode:httpStatus.CREATED,
        message:"User Updated Successfully",
        data:user,
    })
})

// eslint-disable-next-line @typescript-eslint/no-unused-vars
const getAllUsers = catchAsync(async(req:Request,res:Response,next:NextFunction)=>{
    const result = await RiderServices.getAllUsers();

    sendResponse(res, {
        success: true,
        statusCode: httpStatus.CREATED,
        message: "All Users Retrieved Successfully",
        data: result.data,
        meta: result.meta
    })
})

// eslint-disable-next-line @typescript-eslint/no-unused-vars
const setBlocked = catchAsync(async(req:Request,res:Response,next:NextFunction)=>{

    const riderId = req.params.id;
    const payload = req.body;
  
    const updatedStatus = await RiderServices.setBlocked(riderId,payload);

    sendResponse(res,{
        success:true,
        statusCode:httpStatus.CREATED,
        message:"Ride Status Updated",
        data:updatedStatus,
    })
})

export const UserControllers = {
    createUser,
    getAllUsers,
    updateUser,
    setBlocked
}