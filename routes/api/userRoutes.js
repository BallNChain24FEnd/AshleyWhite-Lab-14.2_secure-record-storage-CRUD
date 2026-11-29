import { Router } from "express";
import { User } from "../../models/index.js";
import { signToken } from "../../utils/auth.js";

const router = Router();

// POST /api/users/register
// Register a new user
router.post("/register", async (req, res) => {
    try {
        const { username, email, password } = req.body;

        const user = await User.create({
            username,
            email,
            password
        });

        const token = signToken(user);

        res.status(201).json({
            token,
            user: {
                _id: user._id,
                username: user.username,
                email: user.email
            }
        });
    } catch (error) {
        res.status(400).json({
            message: error.message
        });
    }
});

// POST /api/users/login
// Authenticate an existing user
router.post("/login", async (req, res) => {
    try {
        const { email, password } = req.body;

        if (!email || !password) {
            return res.status(400).json({
                message: "Email and password are required."
            });
        }

        const user = await User.findOne({
            email: email.trim().toLowerCase()
        });

        if (!user) {
            return res.status(401).json({
                message: "Invalid email or password."
            });
        }

        const correctPw = await user.isCorrectPassword(password);

        if (!correctPw) {
            return res.status(401).json({
                message: "Invalid email or password."
            });
        }

        const token = signToken(user);

        res.status(200).json({
            token,
            user: {
                _id: user._id,
                username: user.username,
                email: user.email
            }
        });
    } catch (error) {
        res.status(500).json({
            message: "Unable to log in."
        });
    }
});

export default router;
