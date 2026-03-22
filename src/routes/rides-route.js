import express from "express"
import * as controller from "../controllers/rides-controller.js"

const router = express.Router()

router.get("/", controller.getAllRides)
router.get("/:id", controller.getRidesById)

export default router