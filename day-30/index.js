import express from "express"
import cors from "cors"
import dotenv from "dotenv"
dotenv.config()
const app = express()

app.use(cors({
    origin: "*",
    methods: ["GET", "POST", "PUT", "PATCH", "DELETE"],
    credentials: true,
    allowedHeaders: ["Content-Type", "Authorization"],
    cookie: {
        secure: true,
        httpOnly: true,
        sameSite: "none"
    }
}))

app.use(express.json())
app.use(express.urlencoded())

import apiRouter from "./routes/api.js"
app.use("/api", apiRouter) 

app.listen(process.env.PORT, () => {
    console.log(`Server is running on: http://localhost:${process.env.PORT}`);
})