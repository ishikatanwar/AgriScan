// routes/scanRoute.js
import express from "express"
import { scanImage } from "../controllers/scanController.js"
const router = express.Router()
router.post("/scan", scanImage)
export default router