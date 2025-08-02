import AppError from "../../errorHelpers/AppError";
import httpStatus from "http-status-codes";
import { JwtPayload } from "jsonwebtoken";
import { IRide, Status } from "./ride.interface";
import { Ride } from "./ride.model";
import { IsActive, Role } from "../user/user.interface";
import { DriverRole, inRiding } from "../driver/driver.interface";
import { Driver } from "../driver/driver.model";
import { User } from "../user/user.model";

const createRide = async (
  decodedToken: JwtPayload,
  payload: Partial<IRide>
) => {
  if (decodedToken.role === DriverRole.DRIVER) {
    throw new AppError(httpStatus.FORBIDDEN, "You are not authorized");
  }
  if (decodedToken.role === Role.RIDER) {
    if (
      decodedToken.IsActive === IsActive.INACTIVE ||
      decodedToken.IsActive === IsActive.BLOCKED
    )
      throw new AppError(
        httpStatus.FORBIDDEN,
        "Your account is blocked/inactive"
      );
  }

  const isRiderExist = await User.findById(decodedToken.userId);

  if (!isRiderExist) {
    throw new AppError(httpStatus.NOT_FOUND, "Rider Not Found");
  }

  const { rider, pickupLocation, destinationLocation, fare, ...rest } = payload;

  const ride = await Ride.create({
    rider,
    pickupLocation,
    destinationLocation,
    fare,
    ...rest,
  });
  return ride;
};

const cancelRide = async (
  rideId: string,
  payload: Partial<IRide>,
  decodedToken: JwtPayload
) => {
  const ifRideExist = await Ride.findById(rideId);
  if (!ifRideExist) {
    throw new AppError(httpStatus.NOT_FOUND, "Ride Not Found");
  }
  const isRiderExist = await User.findById(decodedToken.userId);

  if (!isRiderExist) {
    throw new AppError(httpStatus.NOT_FOUND, "Rider Not Found");
  }
  if (decodedToken.role === DriverRole.DRIVER) {
    throw new AppError(httpStatus.FORBIDDEN, "You are not authorized");
  }
  if (String(ifRideExist.rider) !== String(decodedToken.userId)) {
    throw new AppError(
      httpStatus.FORBIDDEN,
      "You are not allowed to update The status"
    );
  }
  if (ifRideExist.status === Status.REQUESTED) {
    ifRideExist.status = Status.CANCELED;
    ifRideExist.statusHistory.push({ status: Status.CANCELED });
    await ifRideExist.save();
  } else {
    throw new Error("Cannot cancel Ride is Accepted");
  }
};

const getHistory = async (riderId: string, decodedToken: JwtPayload) => {
  const isRiderExist = await User.findById(riderId);

  if (!isRiderExist) {
    throw new AppError(httpStatus.NOT_FOUND, "Rider Not Found");
  }
  if (String(riderId) !== String(decodedToken.userId)) {
    throw new AppError(
      httpStatus.FORBIDDEN,
      "You are not allowed See the History. It is another Rider History. Not Your's"
    );
  }

  if (decodedToken.role === DriverRole.DRIVER) {
    throw new AppError(httpStatus.FORBIDDEN, "You are not authorized");
  }
  if (decodedToken.role === Role.RIDER) {
    if (
      decodedToken.IsActive === IsActive.INACTIVE ||
      decodedToken.IsActive === IsActive.BLOCKED
    )
      throw new AppError(
        httpStatus.FORBIDDEN,
        "Your account is blocked/inactive"
      );
  }

  const rides = await Ride.find({ rider: riderId }).sort({ createdAt: -1 });

  return rides;
};

const setStatus = async (
  rideId: string,
  payload: Partial<IRide>,
  decodedToken: JwtPayload
) => {
  
  
  const ifRideExist = await Ride.findById(rideId);
  if (!ifRideExist) {
    throw new AppError(httpStatus.NOT_FOUND, "Ride Not Found");
  }
 

  const isDriverBlocked = await Driver.findById(decodedToken.userId);
  if (!isDriverBlocked) {
    throw new AppError(httpStatus.NOT_FOUND, "Driver Not Found");
  }
  if (isDriverBlocked.isActive === IsActive.BLOCKED) {
    throw new AppError(httpStatus.NOT_FOUND, "You Are Blocked");
  }

  if (ifRideExist.status !== Status.REQUESTED) {
    if (String(ifRideExist.driver) !== String(decodedToken.userId)) {
      throw new AppError(
        httpStatus.FORBIDDEN,
        "This is not your Route . You are not allowed to set the status"
      );
    }
    throw new AppError(httpStatus.NOT_FOUND, "Ride is not in requested phase");
  }

  if (isDriverBlocked.inRiding === inRiding.YES) {
    throw new AppError(httpStatus.BAD_REQUEST, "You are already on a ride");
  }

  if (payload.status) {
    ifRideExist.status = payload.status;
  }

  if (payload.status === Status.ACCEPTED) {
    isDriverBlocked.inRiding = inRiding.YES;
    ifRideExist.driver = decodedToken.userId;
    await isDriverBlocked.save();
    await ifRideExist.save();
  }
  await ifRideExist.save();

  await Driver.findByIdAndUpdate(decodedToken.userId,{
    $push:{
      earningHistory:{
        amount:ifRideExist.fare,
        sourceRide:rideId
      }
    }
  });
  
  return ifRideExist;
};

const setUpdatedStatus = async (
  rideId: string,
  payload: Partial<IRide>,
  decodedToken: JwtPayload
) => {
  const ifRideExist = await Ride.findById(rideId);
  if (!ifRideExist) {
    throw new AppError(httpStatus.NOT_FOUND, "Ride Not Found");
  }
  const isDriverBlocked = await Driver.findById(decodedToken.userId);

  if (!isDriverBlocked) {
    throw new AppError(httpStatus.NOT_FOUND, "Driver Not Found");
  }

  if (isDriverBlocked.isActive === IsActive.BLOCKED) {
    throw new AppError(httpStatus.NOT_FOUND, "You Are Blocked");
  }

  if (String(ifRideExist.driver) !== String(decodedToken.userId)) {
    throw new AppError(
      httpStatus.FORBIDDEN,
      "You are not allowed to update The status"
    );
  }
  if (ifRideExist.status !== Status.REQUESTED) {
    if (payload.status) {
      ifRideExist.status = payload.status;
    }
    if (payload.status === Status.COMPLETED) {
      isDriverBlocked.inRiding = inRiding.NO;
      await isDriverBlocked.save();
    }
  }

  await ifRideExist.save();
  return ifRideExist;
};

export const RideServices = {
  createRide,
  cancelRide,
  getHistory,
  setStatus,
  setUpdatedStatus,
};
