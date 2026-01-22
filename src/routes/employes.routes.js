import { Router } from "express";
import { adminVerify, jwtVerify } from "../middlewares/auth.middlewares.js";
import { createdEmployes, deleteEmploy, updateEmployes } from "../controllers/employ.controllers.js";

const router = Router()

router.route("/create").post(jwtVerify, adminVerify, createdEmployes)
router.route("/update/:employID").patch(jwtVerify, adminVerify, updateEmployes)
router.route("/delete/:employID").delete(jwtVerify, adminVerify, deleteEmploy)



export default router