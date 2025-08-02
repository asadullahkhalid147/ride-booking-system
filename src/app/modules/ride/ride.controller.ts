import { NextFunction, Request, Response } from "express";
import httpStatus from "http-status-codes"
import { catchAsync } from "../../utils/catchAsync";
import { sendResponse } from "../../utils/sendResponse";
import { JwtPayload } from "jsonwebtoken";
import { RideServices } from "./ride.service";



// eslint-disable-next-line @typescript-eslint/no-unused-vars
const createRide = catchAsync(async(req:Request,res:Response,next:NextFunction)=>{

    const verifiedToken = req.user;
    const payload = req.body;
    const ride = await RideServices.createRide(verifiedToken,payload);


    sendResponse(res,{
        success:true,
        statusCode:httpStatus.CREATED,
        message:"Ride Created Successfully",
        data:ride,
    })
})

// eslint-disable-next-line @typescript-eslint/no-unused-vars
const cancelRide = catchAsync(async(req:Request,res:Response, next:NextFunction)=>{
    const rideId = req.params.id;
    const verifiedToken = req.user;
    const payload = req.body;
    

    const cancel = await RideServices.cancelRide(rideId,payload,verifiedToken as JwtPayload);;

    sendResponse(res,{
        success:true,
        statusCode:httpStatus.CREATED,
        message:"Ride Canceled Successfully",
        data:cancel,
    })
})

// eslint-disable-next-line @typescript-eslint/no-unused-vars
const getHistory = catchAsync(async(req:Request,res:Response,next:NextFunction)=>{

    const riderId = req.params.id;
    const verifiedToken = req.user;
    const history = await RideServices.getHistory(riderId,verifiedToken);

    sendResponse(res,{
        success:true,
        statusCode:httpStatus.CREATED,
        message:"Ride History",
        data:history,
    })
})


// eslint-disable-next-line @typescript-eslint/no-unused-vars
const setStatus = catchAsync(async(req:Request,res:Response, next:NextFunction)=>{

    const rideId = req.params.id;
    const payload = req.body;
    const verifiedToken = req.user;
    const status = await RideServices.setStatus(rideId,payload,verifiedToken);

    sendResponse(res,{
        success:true,
        statusCode:httpStatus.CREATED,
        message:"Ride Status",
        data:status,
    })
})

// eslint-disable-next-line @typescript-eslint/no-unused-vars
const setUpdatedStatus = catchAsync(async(req:Request,res:Response,next:NextFunction)=>{

    const rideId = req.params.id;
    const payload = req.body;
    const verifiedToken = req.user;
    const updatedStatus = await RideServices.setUpdatedStatus(rideId,payload,verifiedToken);

    sendResponse(res,{
        success:true,
        statusCode:httpStatus.CREATED,
        message:"Ride Status Updated",
        data:updatedStatus,
    })
})


export const RideControllers = {
    createRide,
    cancelRide,
    getHistory,
    setStatus,
    setUpdatedStatus
    
}