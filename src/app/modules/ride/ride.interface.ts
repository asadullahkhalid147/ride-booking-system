// ride.interface.ts
import { Types } from 'mongoose';

export enum Status {
    REQUESTED = "REQUESTED",
    ACCEPTED = "ACCEPTED",
    PICKED_UP ="PICKED_UP",
    IN_TRANSIT = "IN_TRANSIT",
    COMPLETED = "COMPLETED",
    CANCELED = "CANCELED",
    REJECTED = "REJECTED"
}
export interface IsStatusHistory {
  status: Status;
  timestamp?: Date;
}

export interface IRide {
  rider: Types.ObjectId;
  driver?:Types.ObjectId;
  pickupLocation:string;
  destinationLocation: string;
  status?: Status
  fare: number;
 statusHistory?: IsStatusHistory[]
}
