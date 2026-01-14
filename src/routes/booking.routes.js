import { Router } from "express";
import { jwtVerify } from "../middlewares/auth.middlewares.js";
import { createBooking, updateBookings } from "../controllers/booking.controllers.js";
const router = Router()


router.route('/add').post(jwtVerify, createBooking)
router.route("/update/:bookingID").patch(jwtVerify, updateBookings)

export default router;