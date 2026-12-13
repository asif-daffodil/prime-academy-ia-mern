import express from "express"
import { julFunc } from "../controllers/apiController.js"
const router = express.Router()

router.get("/julfikar", julFunc)

export default router

