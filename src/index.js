import express from "express"
import dotenv from "dotenv"
import cors from "cors"
dotenv.config()

import { db } from "../lib/mysqldb.js"
import connectDB from "../lib/mongodb.js"
import userRoutes from "../routes/userRoutes.js"
connectDB()

const app = express()
app.use(express.json())
app.use(cors())
app.use("/api", userRoutes)

app.get("/", (req, res) => {
    return res.json({
        "message": "API is working."
    })
})

app.get("/api/db", async (req, res) => {
    try {
        const [rows] = await db.query("SELECT * FROM customer")
        return res.json(rows)
    } catch (error) {
        res.status(500).json({ "message": error.message })
    }
})

const PORT = process.env.PORT || 5000
app.listen(PORT, () => {
    console.log(`>> Server is up and running at http://localhost:${PORT}`)
})