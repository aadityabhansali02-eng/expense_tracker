import express from "express"
import { login, register, logout, refresh, setincome } from "../controller/auth.js"
import { protect } from "../middlewares/auth.js"
const Router = express.Router()
// --------------------- LOGIN ---------------------
Router.post("/loginsubmit", async (req, res) => {
    login(req, res)
})

Router.get("/refresh", (req, res) => {
    refresh(req, res)
})
// --------------------- REGISTER ---------------------
Router.post("/registersubmit", async (req, res) => {
    register(req, res)
})


// --------------------- LOGOUT ---------------------
Router.get("/logout", protect, (req, res) => {

    logout(req, res)
})
Router.get("/verify", protect, (req, res) => {
    res.status(200).json({ message: "connected successfully" });




})
Router.post("/user/setincome", protect, (req, res) => {
    setincome(req, res, req.body.income)


})
export default Router