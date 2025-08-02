// ride.validation.ts
import { z } from 'zod';
import { Status } from './ride.interface';

const statusHistorySchema = z.object({
      status:z.enum(Object.values(Status) as [string]),
      timeStamp:z.date().optional(),
});

export const updateRideStatusZodSchema = z.object({
   status: z
        .enum(Object.values(Status) as [string])
});


export const rideZodSchema = z.object({
  rider: z.string().regex(/^[a-f\d]{24}$/i, "Invalid ObjectId for rider"),
 
  pickupLocation:z
        .string({ invalid_type_error: "Name must be string" })
        .min(2, { message: "Name must be at least 2 characters long." })
        .max(50, { message: "Name cannot exceed 50 characters." }),
  destinationLocation: z
        .string({ invalid_type_error: "Name must be string" })
        .min(2, { message: "Name must be at least 2 characters long." })
        .max(50, { message: "Name cannot exceed 50 characters." }),
  status: z
        .enum(Object.values(Status) as [string])
        .optional(),
  fare: z.number().min(0).optional(),
  statusHistory: z.array(statusHistorySchema).optional(),
  
});
