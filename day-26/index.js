import express from "express"
import cors from "cors"
import dotenv from "dotenv"
dotenv.config()

const app = express()
app.use(cors({
    origin: "http://localhost:5173",
    credentials: true,
    allowedHeaders: ["Content-Type", "Authorization"],
    methods: ["GET", "POST", "PUT", "PATCH", "DELETE"]
}))

app.get("/", (req, res) => {
    res.send("Hello World!")
})

app.post("/shakib{/:id}", (req, res) => {
    try {
        const {id} = req.params
        if(!id) {
            throw new Error("Id is require")
        }
        res.status(201).json({id})
    }catch(err) {
        res.status(500).json({ message: err.message })
    }
})

app.put("/", (req, res) => {
    res.send("This is put method")
})

app.delete("/", (req, res) => {
    res.send("This is delete method")
})

app.listen(process.env.PORT, () => {
    console.log("Server is running")
})

