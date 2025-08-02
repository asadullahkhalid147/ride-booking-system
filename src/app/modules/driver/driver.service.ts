import AppError from "../../errorHelpers/AppError";
import httpStatus from "http-status-codes"
import bcryptjs from "bcryptjs"
import { envVars } from "../../config/env";
import { JwtPayload } from "jsonwebtoken";
import { DriverRole, IAuthProvider, IDriver } from "./driver.interface";
import { Driver } from "./driver.model";
import { Role } from "../user/user.interface";


const createDriver = async(payload: Partial<IDriver>)=>{
   
    const {email,password,...rest} = payload;
    const isDriverExist = await Driver.findOne({email})
    
    if(isDriverExist){
        throw new AppError(httpStatus.BAD_REQUEST,"Driver Already Exist")
    }

    const hashPassword = await bcryptjs.hash(password as string ,Number(envVars.BCRYPT_SALT_ROUND));

    const authProvider:IAuthProvider = {provider:"credentials",providerId:email as string}

    const driver = await Driver.create({
        email,
        password: hashPassword,
        auths:[authProvider],
        ...rest

    })
    return driver
}

const updateDriver = async(userId: string, payload: Partial<IDriver>,decodedToken:JwtPayload)=>{

    const ifDriverExist = await Driver.findById(userId);
    if(!ifDriverExist){
        throw new AppError(httpStatus.NOT_FOUND,"Driver Not Found");
    }
    

    if(payload.driverRole){
        if(decodedToken.role === Role.RIDER || decodedToken.role===DriverRole.DRIVER || decodedToken.role==Role.USER){
            throw new AppError(httpStatus.FORBIDDEN,"You are not authorized");
        }
        
    }
    if(payload.isActive || payload.isDeleted || payload.isVerified){


        if(decodedToken.role === Role.RIDER || decodedToken.role===DriverRole.DRIVER || decodedToken.role == Role.USER){
            throw new AppError(httpStatus.FORBIDDEN,"You are not authorized");
        }
    }

    if(payload.password){
        payload.password = await bcryptjs.hash(payload.password,Number(envVars.BCRYPT_SALT_ROUND))
    }


    const newUpdatedDriver = await Driver.findByIdAndUpdate(userId,payload,{new:true,runValidators:true})

    return newUpdatedDriver;

}

const updateAvailability = async(userId: string, payload: Partial<IDriver>,decodedToken:JwtPayload)=>{

 
    const ifDriverExist = await Driver.findById(userId);
    if(!ifDriverExist){
        throw new AppError(httpStatus.NOT_FOUND,"Driver Not Found");
    }
    

    if(String(decodedToken.userId)!==String(userId)){
        throw new AppError(httpStatus.FORBIDDEN,"You are not allowed wow update")
    }
    if(payload.IsAvailable){
        ifDriverExist.IsAvailable = payload.IsAvailable;
    }
    await ifDriverExist.save();
    return ifDriverExist;
}


const getAllDrivers = async()=>{
    const users = await Driver.find({});
    const totalDrivers = await Driver.countDocuments();
    return {
        data:users,
        meta:{
            total:totalDrivers
        }
    };
}


const setBlocked = async(driverId: string, payload: Partial<IDriver>)=>{

    const ifDriverExist = await Driver.findById(driverId);
    if(!ifDriverExist){
        throw new AppError(httpStatus.NOT_FOUND,"Driver Not Found");
    }

         if(payload.isActive){
        ifDriverExist.isActive = payload.isActive;
    }
    await ifDriverExist.save();
    return ifDriverExist;
}

const getEarningHistory =  async(driverId: string,decodedToken:JwtPayload)=>{

    const isDriverExist = await Driver.findById(driverId)
    if(!isDriverExist){
        throw new AppError(httpStatus.NOT_FOUND,"Driver Not Found");
    }

    if(driverId!==String(decodedToken.userId)){
        throw new AppError(httpStatus.NOT_FOUND,"You are Not allowed to get the information of this route.");
    }
    return isDriverExist.earningHistory;
}

export const DriverServices = {
    createDriver,
    updateDriver,
    getAllDrivers,
    updateAvailability,
    setBlocked,
    getEarningHistory
}