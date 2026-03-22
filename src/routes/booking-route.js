import express from "express"
import * as controller from "../controllers/booking-controller.js"

const router = express.Router()

router.get("/", controller.getAllBooking)
router.get("/:id", controller.getBookingById)
router.post("/users/:userId", controller.createBooking)
router.put("/users/:userId/rides/:rideId", controller.updateBooking)
router.delete("/users/:userId/rides/:rideId", controller.cancelBooking)

export default router