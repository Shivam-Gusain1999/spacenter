import { Router } from "express";
import { adminVerify, jwtVerify } from "../middlewares/auth.middlewares.js";
import { createCategory, deleteCategory, getCategories, updateCategory } from "../controllers/category.controllers.js";

const router = Router()

router.route("/create").post(jwtVerify, adminVerify, createCategory)
router.route("/update/:categoryID").patch(jwtVerify, adminVerify, updateCategory)

router.route('/delete/:categoryID').delete(jwtVerify, adminVerify, deleteCategory)

router.route("/getAllCategories").get(getCategories)

export default router
