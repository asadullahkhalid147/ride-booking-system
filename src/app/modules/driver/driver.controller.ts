import { NextFunction, Request, Response } from "express";
import httpStatus from "http-status-codes"
import { catchAsync } from "../../utils/catchAsync";
import { sendResponse } from "../../utils/sendResponse";
import { JwtPayload } from "jsonwebtoken";
import { DriverServices } from "./driver.service";
import { verifyToken } from "../../utils/jwt";
import { envVars } from "../../config/env";



// eslint-disable-next-line @typescript-eslint/no-unused-vars
const createDriver = catchAsync(async(req:Request,res:Response,next:NextFunction)=>{
    const user = await DriverServices.createDriver(req.body);

    sendResponse(res,{
        success:true,
        statusCode:httpStatus.CREATED,
        message:"User Created Successfully",
        data:user,
    })
})

// eslint-disable-next-line @typescript-eslint/no-unused-vars
const updateDriver = catchAsync(async(req:Request,res:Response,next:NextFunction)=>{
    const userId = req.params.id;

    const token = req.headers.authorization
    const verifiedToken = verifyToken(token as string,envVars.JWT_ACCESS_SECRET)as JwtPayload
    // const verifiedToken = req.user
    
    const payload = req.body;
    const user = await DriverServices.updateDriver(userId,payload,verifiedToken as JwtPayload);


    sendResponse(res,{
        success:true,
        statusCode:httpStatus.CREATED,
        message:"User Updated Successfully",
        data:user,
    })
})

// eslint-disable-next-line @typescript-eslint/no-unused-vars
const getAllDriver= catchAsync(async(req:Request,res:Response,next:NextFunction)=>{
    const result = await DriverServices.getAllDrivers();

    sendResponse(res, {
        success: true,
        statusCode: httpStatus.CREATED,
        message: "All Users Retrieved Successfully",
        data: result.data,
        meta: result.meta
    })
})

// eslint-disable-next-line @typescript-eslint/no-unused-vars
const updateAvailability = catchAsync(async(req:Request,res:Response,next:NextFunction)=>{
    const userId = req.params.id;

    const token = req.headers.authorization
    const verifiedToken = verifyToken(token as string,envVars.JWT_ACCESS_SECRET)as JwtPayload
    // const verifiedToken = req.user
    
    const payload = req.body;
    
    const user = await DriverServices.updateAvailability(userId,payload,verifiedToken as JwtPayload);


    sendResponse(res,{
        success:true,
        statusCode:httpStatus.CREATED,
        message:"Availability Updated Successfully",
        data:user,
    })
})

// eslint-disable-next-line @typescript-eslint/no-unused-vars
const setBlocked = catchAsync(async(req:Request,res:Response,next:NextFunction)=>{

    const driverId = req.params.id;
    const payload = req.body;
  
    const updatedStatus = await DriverServices.setBlocked(driverId,payload);

    sendResponse(res,{
        success:true,
        statusCode:httpStatus.CREATED,
        message:"Ride Status Updated",
        data:updatedStatus,
    })
})

// eslint-disable-next-line @typescript-eslint/no-unused-vars
const getEarningHistory = catchAsync(async(req:Request,res:Response,next:NextFunction)=>{
    const driverId = req.params.id;
    const token = req.headers.authorization
    const verifiedToken = verifyToken(token as string,envVars.JWT_ACCESS_SECRET)as JwtPayload

    
    const Driver = await DriverServices.getEarningHistory(driverId,verifiedToken as JwtPayload);


    sendResponse(res,{
        success:true,
        statusCode:httpStatus.CREATED,
        message:"Getting Earning history of Driver",
        data:Driver,
    })
})

export const DriverControllers = {
    createDriver,
    updateDriver,
    getAllDriver,
    updateAvailability,
    setBlocked,
    getEarningHistory
}