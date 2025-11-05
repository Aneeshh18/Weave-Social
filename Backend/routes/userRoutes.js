import express from "express";
import { signupUser, signinUser, logOutUser, followUnfollowUser, updateUserProfile, getUserProfile } from "../controllers/userController.js";
import protectRoute from "../middlewares/protectRoute.js";

const router = express.Router();

router.get("/profile/:username", getUserProfile);
router.post("/signup", signupUser);
router.post("/signin", signinUser);
router.post("/logout", logOutUser);
router.post("/follow/:id", protectRoute, followUnfollowUser);
router.post("/update/:id", protectRoute, updateUserProfile);


export default router; 