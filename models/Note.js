import { Schema, model } from "mongoose";

// Define the Note schema
const noteSchema = new Schema({
    title: {
        type: String,
        required: true,
        trim: true
    },
    content: {
        type: String,
        required: true
    },
    createdAt: {
        type: Date,
        default: Date.now
    },
    // Associate each note with its owner
    user: {
        type: Schema.Types.ObjectId,
        ref: "User",
        required: true
    }
});

// Create the Note model
const Note = model("Note", noteSchema);

export default Note;
