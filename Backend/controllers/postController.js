import Post from "../model/PostModel.js";
import User from "../model/userModel.js";

const createPost = async (req, res) => {
    try {
        const { postedBy, img, text } = req.body;

        if (!postedBy || !text) {
            return res.status(400), json({ message: "Postedby and text fields are required" })
        }
        const user = await User.findById(postedBy);
        if (!user) return res.status(404).json({ message: "User not found" });

        if (user._id.toString() !== req.user._id.toString()) {
            return res.status(403).json({ message: "Unauthorized to create post" })
        }

        const maxLen = 500;
        if (text.length > maxLen) {
            res.status(400).json({ message: `Text must be less than ${maxLen} Characters` })
        }

        const newPost = new Post({ postedBy, text, img });
        await newPost.save();
        res.status(200).json({ message: "Post Created succesfully", newPost });
    } catch (err) {
        console.error("Error in createPost:", err);
        res.status(500).json({ message: err.message });
    }
}

const getPost = async (req, res) => {
    try {
        const post = await Post.findById(req.params.id);

        if (!post) {
            res.status(400).json({ message: "Post not found" })
        }

        res.status(200).json({ post });
    } catch (err) {
        console.error("Error in getPost:", err);
        res.status(500).json({ message: err.message });
    }
}

const deletePost = async (req, res) => {
    try {
        const post = await Post.findById(req.params.id);

        if (!post) {
            res.status(404).json({ message: "Post not found" })
        }

        if (post.postedBy.toString() != req.user._id.toString()) {
            res.status(401).json({ message: "You are not authorized to delete this post" })
        }
        await Post.findByIdAndDelete(req.params.id);
        res.status(200).json({
            message: "Post Deleted Successfully"
        })

    } catch (err) {
        console.error("Error in deletePost:", err);
        res.status(500).json({ message: err.message });
    }
}

const likeUnlikePost = async (req, res) => {
    try {
        const { id: postId } = req.params;
        const userId = req.user._id;

        const post = await Post.findById(postId);
        if (!post) {
            return res.status(404).json({ message: "Post not found" });
        }

        const userLikedPost = post.likes.includes(userId);

        if (userLikedPost) {
            // Unlike post
            await Post.updateOne({ _id: postId }, { $pull: { likes: userId } });
            return res.status(200).json({ message: "Post unliked successfully" });
        } else {
            // Like post
            await Post.updateOne({ _id: postId }, { $addToSet: { likes: userId } });
            return res.status(200).json({ message: "Post liked successfully" });
        }

    } catch (err) {
        console.error("Error in likeUnlikePost:", err);
        res.status(500).json({ message: "Server error", error: err.message });
    }
};


const replyPost = async (req, res) => {
    try {
        const { id: postId } = req.params;
        const { text } = req.body;
        const { _id: userId, userProfilePicture, username } = req.user;

        if (!text || !text.trim()) {
            return res.status(400).json({ message: "Text is required" });
        }

        const reply = { userId, text: text.trim(), userProfilePicture, username };

        const updatedPost = await Post.findByIdAndUpdate(
            postId,
            { $push: { replies: reply } },
            { new: true }
        );

        if (!updatedPost) {
            return res.status(404).json({ message: "Post not found" });
        }

        res.status(200).json({
            message: "Reply added successfully",
            post: updatedPost,
        });

    } catch (err) {
        console.error("Error in replyPost:", err);
        res.status(500).json({ message: "Server error", error: err.message });
    }
};

const getFeedPosts = async (req, res) => {
    try {
        const userId = req.user._id;
        const user = await User.findById(userId).select("following");

        if (!user) {
            return res.status(404).json({ message: "User doesn't exist" });
        }

        //short circuit
        if (!user.following || user.following.length === 0) {
            return res.status(200).json({ feeds: [] });
        }

        // Optionally include user's own posts
        const following = [...user.following, userId];

        const feeds = await Post.find({ postedBy: { $in: following } })
            .sort({ createdAt: -1 })
            .lean();

        res.status(200).json({ feeds });

    } catch (err) {
        console.error("Error in getFeedPosts:", err);
        res.status(500).json({ message: "Server error", error: err.message });
    }
};


export { createPost, getPost, deletePost, likeUnlikePost, replyPost, getFeedPosts };