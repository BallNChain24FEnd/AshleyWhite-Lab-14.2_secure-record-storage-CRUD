import { Router } from "express";
import apiRoutes from "./api/index.js";

const router = Router();

// Mount the API routes
router.use("/api", apiRoutes);

// Handle routes that do not exist
router.use((req, res) => {
    res.status(404).json({
        message: "Route not found."
    });
});

export default router;
