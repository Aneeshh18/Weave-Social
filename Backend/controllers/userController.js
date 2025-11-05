import User from "../model/userModel.js";
import bcrypt from "bcryptjs";
import generateToken from "../utils/helpers/generateTokenAndSetCookie.js";

const signupUser = async (req, res) => {
    try {
        const { name, username, email, password } = req.body;
        const user = await User.findOne({
            $or: [{ email }, { username }]
        });
        if (user) {
            return res.status(400).json({ message: "User with this email or username already exists" });

        }

        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);
        const newUser = new User({
            name,
            username,
            email,
            password: hashedPassword,
        });
        await newUser.save();
        if (newUser) {
            generateToken(newUser._id, res);
            res.status(201).json({
                __id: newUser._id,
                name: newUser.name,
                username: newUser.username,
                email: newUser.email,
            });
        } else {
            res.status(400).json({ message: "Invalid user data" });
        }

    } catch (err) {
        console.error("Error in singupUser:", err.message);
        res.status(500).json({ message: err.message });
    }
}

const signinUser = async (req, res) => {
    try {
        const { username, password } = req.body;

        const user = await User.findOne({ username });
        if (!user) {
            return res.status(400).json({ message: "Invalid username or password" });
        }

        const correctPassword = await bcrypt.compare(password, user.password);
        if (!correctPassword) {
            return res.status(400).json({ message: "Invalid username or password" });
        }

        generateToken(user._id, res);

        res.status(200).json({
            _id: user._id,
            name: user.name,
            username: user.username,
            email: user.email,
        });
    } catch (err) {
        console.error("Error in signinUser:", err.message);
        res.status(500).json({ message: err.message });
    }
};

const logOutUser = async (req, res) => {
    try {
        res.cookie("token", "", {
            maxAge: 1,
        });
        res.status(200).json({ message: "Logged out successfully" });
    } catch (err) {
        console.error("Error in Logout:", err.message);
        res.status(500).json({ message: err.message });
    }
}

const followUnfollowUser = async (req, res) => {
    try {
        const { id } = req.params;
        const userToModify = await User.findById(id);
        const loggedInUser = await User.findById(req.user._id);

        if (id.toString() === req.user._id.toString()) {
            return res.status(400).json({ message: "You cannot follow/unfollow yourself" });
        }
        if (!userToModify) {
            return res.status(400).json({ message: "User not found" });
        }

        const isFollowing = loggedInUser.following.includes(id);

        if (isFollowing) {
            await User.findByIdAndUpdate(req.user._id, {
                $pull: { following: id },
            });
            await User.findByIdAndUpdate(id, {
                $pull: { followers: req.user._id },
            });
            res.status(200).json({ message: "User unfollowed successfully" });
        } else {
            await User.findByIdAndUpdate(req.user._id, {
                $push: { following: id },
            });
            await User.findByIdAndUpdate(id, {
                $push: { followers: req.user._id },
            });
            res.status(200).json({ message: "User followed successfully" });
        }
    } catch (err) {
        console.error("Error in errorout:", err.message);
        res.status(500).json({ message: err.message });
    }
}

const updateUserProfile = async (req, res) => {
    try {
        const user = await User.findById(req.params.id);
        if (!user) {
            return res.status(404).json({ message: "User not found" });
        }
        if (user._id.toString() !== req.user._id.toString()) {
            return res.status(403).json({ message: "You are not authorized to update this profile" });
        }
        const { name, username, email, bio, password, profilePicture } = req.body;

        if (password) {
            const salt = await bcrypt.genSalt(10);
            user.password = await bcrypt.hash(password, salt);
        }
        user.name = name || user.name;
        user.username = username || user.username;
        user.email = email || user.email;
        user.bio = bio || user.bio;
        user.profilePicture = profilePicture || user.profilePicture;

        const updatedUser = await user.save();
        res.status(200).json({ message: "Profile Updated Succefully", updatedUser });

    } catch (err) {
        console.error("Error in updateUserProfile:", err.message);
        res.status(500).json({ message: err.message });
    }
}

const getUserProfile = async (req, res) => {
    const { username } = req.params;
    try {
        const user = await User.findOne({ username }).select("-password").select("-updatedAt");
        if (!user) return res.status(400).json({ message: "User not found" });

        res.status(200).json(user);
    } catch (err) {
        console.error("Error in getUserProfile");
        res.status(500).json({ message: err.message });
    }
}

export { signupUser, signinUser, logOutUser, followUnfollowUser, updateUserProfile, getUserProfile };