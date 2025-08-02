import mongoose, { Schema } from 'mongoose';
import { Status } from './ride.interface';

const statusHistorySchema = new Schema({
  status: {
    type: String,
    enum: Object.values(Status),
    required: true,
  },
  timestamp: {
    type: Date,
    default: Date.now,
  },
});


const rideSchema = new Schema({
  rider: { type: Schema.Types.ObjectId, ref: 'User', required: true },
  driver: { type: Schema.Types.ObjectId, ref: 'Driver' },
  pickupLocation: { type: String, required: true },
  destinationLocation: { type: String, required: true },
  status: {
    type: String,
    enum: Object.values(Status),
    default: Status.REQUESTED
  },
  fare: { type: Number, required:true },
  statusHistory:[statusHistorySchema],
},  {
    timestamps: true,
    versionKey: false
});

export const Ride = mongoose.model('Ride', rideSchema);
