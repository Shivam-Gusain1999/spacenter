import { Router } from "express";
import { adminVerify, jwtVerify } from "../middlewares/auth.middlewares.js";
import { createServices, deleteService, getServicesCategory, updateServices } from "../controllers/service.controllers.js";

const router = Router()

router.route("/create").post(jwtVerify, adminVerify, createServices)

router.route("update/:serviceID").patch(jwtVerify, adminVerify, updateServices)

router.route("/delete/:serviceID").delete(jwtVerify, adminVerify, deleteService)

router.route("/get").get(getServicesCategory)

export default router 