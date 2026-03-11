import { user } from "../models/user.js"
import bcrypt from "bcrypt"
import jwt from "jsonwebtoken"
import { loginSchema, registerSchema } from "../schemas/auth.js"
const saltrounds = 10;
async function login(req, res) {
    const parsed = loginSchema.safeParse(req.body)
    const { success, error, data } = parsed

    if (!success) {
        return res.status(400).json({ message: error.issues[0].message })
    }

    const users = await user.find({ email: data.email })

    if (users.length === 0) {
        return res.status(404).json({ message: "User not found" })
    }

    const dbpassword = users[0].password
    const enteredpassword = data.password

    const isMatch = await bcrypt.compare(enteredpassword, dbpassword)

    if (!isMatch) {
        return res.status(401).json({ message: "Invalid credentials" })
    }
    else {
        const userid = users[0]._id
        const accesstoken = jwt.sign({ userid: userid }, "secretkey", { expiresIn: 60 * 5 })
        const refreshtoken = jwt.sign({ userid: userid }, "secretkey", { expiresIn: 60 * 60 * 24 * 7 })
        res.cookie("accesstoken", accesstoken, {
            httpOnly: true,
            secure: false,
            sameSite: "strict",
            maxAge: 1000 * 60 * 5
        })
        res.cookie("refreshtoken", refreshtoken, {
            httpOnly: true,
            secure: false,
            sameSite: "strict",
            maxAge: 1000 * 60 * 60 * 24 * 7
        })
        await user.findByIdAndUpdate(userid, { refreshtoken: refreshtoken })
        return res.status(200).json({ message: "valid credentials" })
    }
}

async function register(req, res) {
    const parsed = registerSchema.safeParse(req.body)
    const { success, error, data } = parsed

    if (!success) {
        return res.status(400).json({ message: error.issues[0].message })
    }

    const existing = await user.find({ email: data.email })

    if (existing.length > 0) {
        return res.status(409).json({ message: "User already exists" })
    }

    const hashedpassword = await bcrypt.hash(data.password, saltrounds)

    const users = await user.create({
        firstname: data.firstname,
        email: data.email,
        password: hashedpassword
    })
    const userid = users._id
    const accesstoken = jwt.sign({ userid: userid }, "secretkey", { expiresIn: 60 * 5 })
    const refreshtoken = jwt.sign({ userid: userid }, "secretkey", { expiresIn: 60 * 60 * 24 * 7 })
    res.cookie("accesstoken", accesstoken, {
        httpOnly: true,
        secure: false,
        sameSite: "strict",
        maxAge: 1000 * 60 * 5
    })
    res.cookie("refreshtoken", refreshtoken, {
        httpOnly: true,
        secure: false,
        sameSite: "strict",
        maxAge: 1000 * 60 * 60 * 24 * 7
    })
    await user.findByIdAndUpdate(userid, { refreshtoken: refreshtoken })
    return res.status(200).json({ message: "successfully registered" })
}

async function logout(req, res) {
    const userid = req.user.userid;

    try {
        await user.findByIdAndUpdate(userid, { refreshtoken: null });
    } catch (err) {
        console.log("DB error during logout", err);
    }

    res.clearCookie("accesstoken");
    res.clearCookie("refreshtoken");

    return res.status(200).json({ message: "successfully logged out" });
}
async function refresh(req, res) {
    const refreshtoken = req.cookies.refreshtoken
    if (!refreshtoken) {
        return res.status(401).json({ message: "refreshtoken not found go to login page" })
    }
    else {
        try {
            const decoded = jwt.verify(refreshtoken, "secretkey")
            const userid = decoded.userid;
            const responses = await user.find({ refreshtoken: refreshtoken })
            if (responses.length > 0) {
                const accesstoken = jwt.sign({ userid: userid }, "secretkey", { expiresIn: 60 * 5 })
                const refreshtokens = jwt.sign({ userid: userid }, "secretkey", { expiresIn: 60 * 60 * 24 * 7 })
                res.cookie("accesstoken", accesstoken, {
                    httpOnly: true,
                    secure: false,
                    sameSite: "strict",
                    maxAge: 1000 * 60 * 5
                })
                res.cookie("refreshtoken", refreshtokens, {
                    httpOnly: true,
                    secure: false,
                    sameSite: "strict",
                    maxAge: 1000 * 60 * 60 * 24 * 7
                })
                const response = await user.findByIdAndUpdate(userid, { refreshtoken: refreshtokens })
                if (response) {
                    return res.status(200).json({ message: "new access token and refresh token successfully created" })
                }
            }
            else {
                return res.status(401).json({ message: "refresh token not found in database" })

            }
        } catch (err) {
            return res.status(401).json({ message: "refresh token has expired go to login page" })

        }
    }



}


async function setincome(req, res, income) {
    const userid = req.user.userid;
    const response = await user.findByIdAndUpdate(userid, { income: income })
    res.status(200).json({ message: "successfully updated income" })
}








export { login, register, logout, refresh, setincome }