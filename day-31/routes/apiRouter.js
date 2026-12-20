import express from "express"
import { login, getData } from "../controllers/apiController.js"
import isLogedIn from "../middleware/isLogedIn.js"
const router = express.Router()

router.get("/login", login)
router.get("/get-data", isLogedIn, getData)

export default router