import mongoose from "mongoose";

// Connect to MongoDB Atlas
const connectDB = async () => {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("Successfully connected to MongoDB!");
};

export default connectDB;
