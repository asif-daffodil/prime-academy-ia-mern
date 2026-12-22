import express from "express"
import { login, showMessage, showPass } from "../controllers/apiController.js"
const router = express.Router()

router.get("/", showMessage)
router.post("/create-pass", showPass)
router.post("/login", login)

export default router