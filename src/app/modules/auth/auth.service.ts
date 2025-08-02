
import httpStatus from 'http-status-codes';
import AppError from "../../errorHelpers/AppError";
import { IUser } from "../user/user.interface";
import { User } from "../user/user.model";
import bcrypt from "bcryptjs"
import { generateToken } from '../../utils/jwt';
import { envVars } from '../../config/env';
import { IDriver } from '../driver/driver.interface';
import { Driver } from '../driver/driver.model';

const credentialsLoginForRider = async(payload:Partial<IUser>)=>{
    const {email,password} = payload;
    
    const isUserExist = await User.findOne({email})
    if(!isUserExist){
        throw new AppError(httpStatus.BAD_REQUEST,"Email does not exist")
    }
    const isPasswordMatched = await bcrypt.compare(password as string, isUserExist.password as string)

    if(!isPasswordMatched){
        throw new AppError(httpStatus.BAD_REQUEST,"Incorrect Password")
    }

    const jwtPayload = {
        userId: isUserExist._id,
        email: isUserExist.email,
        role:isUserExist.role
    }

    // const accessToken = jwt.sign(jwtPayload,"secret",{
    //     expiresIn:"1d"
    // })
    const accessToken = generateToken(jwtPayload,envVars.JWT_ACCESS_SECRET,envVars.JWT_ACCESS_EXPIRES)

    return{
        accessToken
    }
}
const credentialsLoginForDriver = async(payload:Partial<IDriver>)=>{
    const {email,password} = payload;
    
    const isDriverExist = await Driver.findOne({email})
    if(!isDriverExist){
        throw new AppError(httpStatus.BAD_REQUEST,"Email does not exist")
    }
    const isPasswordMatched = await bcrypt.compare(password as string, isDriverExist.password as string)

    if(!isPasswordMatched){
        throw new AppError(httpStatus.BAD_REQUEST,"Incorrect Password")
    }

    const jwtPayload = {
        userId: isDriverExist._id,
        email: isDriverExist.email,
        role:isDriverExist.driverRole
    }

    const accessToken = generateToken(jwtPayload,envVars.JWT_ACCESS_SECRET,envVars.JWT_ACCESS_EXPIRES)

    return{
        accessToken
    }
}

export const AuthServices = {
    credentialsLoginForRider,
    credentialsLoginForDriver
}