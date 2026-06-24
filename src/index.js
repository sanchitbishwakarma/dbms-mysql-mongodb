import express from "express"
import dotenv from "dotenv"
dotenv.config()

import { db } from "../lib/mysqldb.js"

const app = express()
app.get("/", (req, res) => {
    return res.json({
        "message": "API is working."
    })
})

app.get("/db", async (req, res) => {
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