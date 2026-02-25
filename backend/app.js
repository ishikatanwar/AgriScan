// app.js
import express from "express"
import cors from "cors"
import dotenv from "dotenv"

import scanRoute from "./routes/scanRoute.js"
import historyRoute from "./routes/historyRoute.js"
import chatRoute from "./routes/chatRoute.js"
import weatherRoute from "./routes/weatherRoute.js"

dotenv.config()

const app = express()

app.use(cors())
app.use(express.json())

app.use("/api", scanRoute)
app.use("/api", historyRoute)
app.use("/api", chatRoute)
app.use("/api", weatherRoute)

app.get("/", (req, res) => {
  res.send("AgriScan Backend Running")
})

app.listen(5000, () => {
  console.log("Server running on port 5000")
})