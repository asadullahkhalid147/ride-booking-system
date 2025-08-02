import { Router } from "express"
import { validateRequest } from "../../middleware/validateRequest"
import { rideZodSchema, updateRideStatusZodSchema } from "./ride.validation"
import { RideControllers } from "./ride.controller"
import { checkAuth } from "../../middleware/checkAuth"
import { Role } from "../user/user.interface"
import { DriverRole } from "../driver/driver.interface"

const router = Router()

// eslint-disable-next-line @typescript-eslint/no-unused-vars
router.post("/createRide",checkAuth(Role.ADMIN,Role.SUPER_ADMIN,Role.RIDER),validateRequest(rideZodSchema),RideControllers.createRide)

router.patch("/cancel/:id",checkAuth(Role.ADMIN,Role.SUPER_ADMIN,Role.RIDER),RideControllers.cancelRide)

router.get("/history/:id",checkAuth(Role.ADMIN,Role.SUPER_ADMIN,Role.RIDER),RideControllers.getHistory)

router.patch("/status/:id",checkAuth(Role.ADMIN,Role.SUPER_ADMIN,DriverRole.DRIVER),validateRequest(updateRideStatusZodSchema),RideControllers.setStatus)

router.patch("/updated-status/:id",checkAuth(Role.ADMIN,Role.SUPER_ADMIN,DriverRole.DRIVER),validateRequest(updateRideStatusZodSchema),RideControllers.setUpdatedStatus)






export const RideRoutes = router