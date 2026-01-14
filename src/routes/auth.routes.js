import { Router } from "express";
import { loginUser, logOutUser, updateCurrentUserPassword, userRegister } from "../controllers/auth.controllers.js";
import { jwtVerify } from "../middlewares/auth.middlewares.js";
const router = Router()


router.route("/register").post(userRegister)
router.route("/login").post(loginUser)
router.route("/logout").post(jwtVerify, logOutUser)
router.route("/update").patch(jwtVerify, updateCurrentUserPassword)


export default router



