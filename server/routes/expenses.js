import express from "express"
import { expensetaker, expensefinder, statcardexpensefinder, deletehandler } from "../controller/expense.js"
import { protect } from "../middlewares/auth.js"
const e = express.Router()


e.post("/", protect, (req, res) => {
    expensetaker(req, res)
})
e.get("/", protect, (req, res) => {
    expensefinder(req, res)

})
e.get("/statcard", protect, (req, res) => {
    statcardexpensefinder(req, res)
})

e.delete("/delete/:id", protect, (req, res) => {
    console.log(req.params.id)
    deletehandler(req, res)

})





export default e
