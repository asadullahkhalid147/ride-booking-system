import { Router } from "express";
import { AuthControllers } from "./auth.controller";

const router = Router()
router.post("/loginRider",AuthControllers.credentialsLoginForRider)
router.post("/loginDriver",AuthControllers.credentialsLoginForDriver)
export const AuthRoutes = router
