import { Types } from "mongoose";

export interface IAuthProvider {
    provider: "google" | "credentials"; 
 
    providerId: string;
}

export interface IEarning{
    amount : number;
    sourceRide: Types.ObjectId;
    createdAt?:Date;
}

export enum IsAvailable{
    ONLINE = "ONLINE",
    OFFLINE = "OFFLINE"
}

export enum DriverRole{
    DRIVER = "DRIVER"
}

export enum inRiding{
    YES = "YES",
    NO = "NO"
}

export enum IsActive {
    ACTIVE = "ACTIVE",
    INACTIVE = "INACTIVE",
    BLOCKED = "BLOCKED"
}

export interface IDriver {
    name: string;
    email: string;
    password: string;
    nidNumber: string;
    licenseNumber: string;
    earningHistory?:IEarning[];
    vechicleNumber:string;
    vehicleModel:string;
    IsAvailable?:IsAvailable;
    inRiding?:inRiding;
    phone?: string;
    isDeleted?: string;
    isActive?: IsActive;
    isVerified?: boolean;
    driverRole: DriverRole;
    
    auths: IAuthProvider[]
}