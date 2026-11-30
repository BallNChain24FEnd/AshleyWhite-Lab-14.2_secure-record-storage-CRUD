import { Router } from "express";
import userRoutes from "./userRoutes.js";
import noteRoutes from "./noteRoutes.js";

const router = Router();

// User authentication routes
router.use("/users", userRoutes);

// Protected note routes
router.use("/notes", noteRoutes);

export default router;
