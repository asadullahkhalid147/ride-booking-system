import { UserControllers } from "./user.controller";
import { createUserZodSchema,  updateUserZodSchema } from "./user.validation";
import { validateRequest } from "../../middleware/validateRequest";
import { checkAuth } from "../../middleware/checkAuth";
import { Router } from "express";
import { Role } from "./user.interface";
const router = Router()


// eslint-disable-next-line @typescript-eslint/no-unused-vars
router.post("/register",validateRequest(createUserZodSchema),UserControllers.createUser)
router.get("/all-users",checkAuth(Role.ADMIN,Role.SUPER_ADMIN),UserControllers.getAllUsers)
router.patch("/:id",validateRequest(updateUserZodSchema),checkAuth(...Object.values(Role)),UserControllers.updateUser)

router.patch("/active-blocked/:id",checkAuth(Role.ADMIN,Role.SUPER_ADMIN),UserControllers.setBlocked)
export const UserRoutes = router