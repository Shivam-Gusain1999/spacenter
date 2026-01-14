import { Router } from "express";
import { adminVerify, jwtVerify } from "../middlewares/auth.middlewares.js";
import { createServices, deleteService, getServicesCategory } from "../controllers/service.controllers.js";

const router = Router()

router.route("/create").post(jwtVerify, adminVerify, createServices)
router.route("/get").get(getServicesCategory)
router.route("/delete/:serviceID").delete(deleteService)

export default router 