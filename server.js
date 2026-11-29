import "dotenv/config";
import express from "express";
import connectDB from "./config/connection.js";
import routes from "./routes/index.js";

const app = express();
const PORT = process.env.PORT || 3019;

// Built-in middleware
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

// Welcome route
app.get("/", (req, res) => {
    res.json({
        message: "Welcome to the Secure Record Storage API!"
    });
});

// Mount application routes
app.use(routes);

// Connect to MongoDB before starting the server
const startServer = async () => {
    try {
        if (!process.env.MONGO_URI || !process.env.JWT_SECRET) {
            throw new Error("Missing required environment variables.");
        }

        await connectDB();

        app.listen(PORT, () => {
            console.log(
                `Server running on port: http://localhost:${PORT}`
            );
        });
    } catch (error) {
        console.error("Connection Error:", error.message);
        process.exit(1);
    }
};

startServer();
