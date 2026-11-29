import { Schema, model } from "mongoose";
import bcrypt from "bcrypt";

// Define the User schema
const userSchema = new Schema({
    username: {
        type: String,
        required: true,
        unique: true,
        trim: true
    },
    email: {
        type: String,
        required: true,
        unique: true,
        trim: true,
        lowercase: true,
        match: [/.+@.+\..+/, "Must use a valid email address"]
    },
    password: {
        type: String,
        required: true,
        minlength: 5
    }
});

// Hash the password before saving the user
userSchema.pre("save", async function () {
    if (this.isNew || this.isModified("password")) {
        const saltRounds = 10;

        this.password = await bcrypt.hash(
            this.password,
            saltRounds
        );
    }
});

// Compare the submitted password with the hashed password
userSchema.methods.isCorrectPassword = async function (password) {
    return bcrypt.compare(password, this.password);
};

// Create the User model
const User = model("User", userSchema);

export default User;
