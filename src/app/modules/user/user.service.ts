import AppError from "../../errorHelpers/AppError";
import { IAuthProvider, IUser, Role } from "./user.interface";
import { User } from "./user.model";
import httpStatus from "http-status-codes"
import bcryptjs from "bcryptjs"
import { envVars } from "../../config/env";
import { JwtPayload } from "jsonwebtoken";
import { DriverRole } from "../driver/driver.interface";
const createUser = async(payload: Partial<IUser>)=>{
   
    const {email,password,role,...rest} = payload;
    const isUserExist = await User.findOne({email})
    
    if(isUserExist){
        throw new AppError(httpStatus.BAD_REQUEST,"User Already Exist")
    }

    // const hashPassword = await bcryptjs.hash(password as string ,10);
    const hashPassword = await bcryptjs.hash(password as string ,Number(envVars.BCRYPT_SALT_ROUND));

    const authProvider:IAuthProvider = {provider:"credentials",providerId:email as string}

    const user = await User.create({
        email,
        password: hashPassword,
        role,
        auths:[authProvider],
        ...rest

    })
    return user
}

const updateUser = async(userId: string, payload: Partial<IUser>,decodedToken:JwtPayload)=>{

    const ifUserExist = await User.findById(userId);
    if(!ifUserExist){
        throw new AppError(httpStatus.NOT_FOUND,"User Not Found");
    }
    

    if(payload.role){

    
        if(decodedToken.role === Role.RIDER || decodedToken.role===DriverRole.DRIVER || decodedToken.role==Role.USER){
            throw new AppError(httpStatus.FORBIDDEN,"You are not authorized");
        }
        
        if(payload.role === Role.SUPER_ADMIN && decodedToken.role === Role.ADMIN){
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


    const newUpdatedUser = await User.findByIdAndUpdate(userId,payload,{new:true,runValidators:true})

    return newUpdatedUser;

}


const getAllUsers = async()=>{
    const users = await User.find({});
    const totalUsers = await User.countDocuments();
    return {
        data:users,
        meta:{
            total:totalUsers
        }
    };
}


const setBlocked = async(riderId: string, payload: Partial<IUser>)=>{

    const ifRiderExist = await User.findById(riderId);
    if(!ifRiderExist){
        throw new AppError(httpStatus.NOT_FOUND,"Rider Not Found");
    }

         if(payload.isActive){
        ifRiderExist.isActive = payload.isActive;
    }
    await ifRiderExist.save();
    return ifRiderExist;
}

   
    



export const RiderServices = {
    createUser,
    getAllUsers,
    updateUser,
    setBlocked
}