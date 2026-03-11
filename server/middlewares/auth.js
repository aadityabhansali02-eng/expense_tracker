import { refresh } from "../controller/auth.js"
import jwt from "jsonwebtoken"
async function protect(req, res, next) {
    const accesstoken = req.cookies.accesstoken;
    if (!accesstoken) {
        res.status(401).json({ message: "access token expired" })
    }
    else {
        try {
            const response = jwt.verify(accesstoken, "secretkey")
            req.user = response;
            next();
        }
        catch (err) {
            return res.status(401).json({ message: "access token expired" })
        }


    }






}
export { protect }