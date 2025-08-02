import { model, Schema } from "mongoose";
import { DriverRole, IAuthProvider, IDriver, inRiding, IsActive, IsAvailable } from "./driver.interface";


const authProviderSchema = new Schema<IAuthProvider>({
    provider: { type: String, required: true },
    providerId: { type: String, required: true }
}, {
    versionKey: false,
    _id: false
})

const earningSchema  = new Schema({
    amount:{type:Number,required:true},
    sourceRide:{type:Schema.Types.ObjectId,ref:'Ride'},
    createdAt:{type:Date,default:Date.now}
});

const userSchema = new Schema<IDriver>({
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    password: { type: String },
    driverRole: {
        type: String,
        enum: Object.values(DriverRole),
        default: DriverRole.DRIVER,
    },
    nidNumber: {type:String, default:"236589745661"},
    licenseNumber: {type:String ,default:"856974632"},
    vechicleNumber:{type:String, default:"dhaka-kha"},
    vehicleModel:{type:String, default:"Tesla"},
    IsAvailable:{
        type: String,
        enum: Object.values(IsAvailable),
        default: IsAvailable.ONLINE,
    },
    phone: { type: String },
    isDeleted: { type: Boolean, default: false },
    isActive: {
        type: String,
        enum: Object.values(IsActive),
        default: IsActive.ACTIVE,
    },
    inRiding:{
        type:String,
        enum:Object.values(inRiding),
        default:inRiding.NO
    },
    isVerified: { type: Boolean, default: false },
    auths: [authProviderSchema],
    earningHistory:[earningSchema]
}, {
    timestamps: true,
    versionKey: false
})

export const Driver = model<IDriver>("Driver", userSchema)