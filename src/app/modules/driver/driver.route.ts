

import { Router } from "express"
import { validateRequest } from "../../middleware/validateRequest"
import { createUserZodSchema, updateAvailabilityZodSchema, updateUserZodSchema } from "./driver.validation"
import { DriverControllers } from "./driver.controller"
import { checkAuth } from "../../middleware/checkAuth"
import { Role } from "../user/user.interface"
import { DriverRole } from "./driver.interface"

const router = Router()

// eslint-disable-next-line @typescript-eslint/no-unused-vars
router.post("/register",validateRequest(createUserZodSchema),DriverControllers.createDriver)

//Admin Or SuperAdmin
router.get("/all-drivers",checkAuth(Role.ADMIN,Role.SUPER_ADMIN),DriverControllers.getAllDriver)


router.patch("/update-driver:id",validateRequest(updateUserZodSchema),checkAuth(Role.ADMIN,Role.SUPER_ADMIN,...Object.values(DriverRole)),DriverControllers.updateDriver)


router.patch("/available/:id",validateRequest(updateAvailabilityZodSchema),checkAuth(Role.ADMIN,Role.SUPER_ADMIN,...Object.values(DriverRole)),DriverControllers.updateAvailability )

//Admin Or SuperAdmin
router.patch("/active-blocked/:id",checkAuth(Role.ADMIN,Role.SUPER_ADMIN),DriverControllers.setBlocked)

router.get('/earning-history/:id',checkAuth(Role.ADMIN,Role.SUPER_ADMIN,...Object.values(DriverRole)), DriverControllers.getEarningHistory);

export const DriverRoutes = router