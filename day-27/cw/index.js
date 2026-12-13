import express from "express"
import cors from "cors"
import dotenv from "dotenv"

const app = express()
dotenv.config()

app.use(cors({
    origin: "*",
    methods: ["GET", "POST", "PUT", "PATCH", "DELETE"],
    allowedHeaders: ["Content-Type", "Authorization"],
    credentials: true,
}))

import apiRouter from "./routes/api.js"
app.use("/api", apiRouter)


app.listen(process.env.PORT, () => {
    console.log(`Server is running on : http://localhost:${process.env.PORT}`);
})