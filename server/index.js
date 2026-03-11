import express from "express"
import cors from "cors"
import dotenv from "dotenv"
import z from "zod"
import mongoose from "mongoose"
import mongoconnect from "./connection.js"
import authRouter from "./routes/auth.js"
import expenseRouter from "./routes/expenses.js"
import cookieParser from "cookie-parser"
const port = 3000
const app = express()
dotenv.config();
app.use(cookieParser())
app.use(express.urlencoded({ extended: true }))
app.use(express.json())
app.use(cors({ origin: "http://localhost:5173", credentials: true }))
app.use("/auth", authRouter)
app.use("/expense", expenseRouter)
mongoconnect("mongodb://127.0.0.1:27017").then(() => {
    console.log("mongo successfully connected")
})
    .catch((err) => {
        console.log("mongo connection failed")
    })





app.listen(port, () => {
    console.log("server is up and running at port: " + port)
})