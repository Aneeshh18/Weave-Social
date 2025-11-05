import jwt from "jsonwebtoken";
import User from "../model/userModel.js";

const protectRoute = async (req, res, next) => {
    try {
        const token = req.cookies.token;
        if (!token) {
            return res.status(401).json({ message: "Unauthorized access" });
        }
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        const user = await User.findById(decoded.userId).select("-password");

        req.user = user;
        next();

    } catch (err) {
        res.status(401).json({ message: "Unauthorized access" });
        console.log("Error in protectRoute middleware:", err.message);
    }
}

export default protectRoute;