import { Router } from "express";
import { Note } from "../../models/index.js";
import { authMiddleware } from "../../utils/auth.js";

const router = Router();

// Protect all note routes with authentication middleware
router.use(authMiddleware);

// GET /api/notes
// Retrieve only the logged-in user's notes
router.get("/", async (req, res) => {
    try {
        const notes = await Note.find({
            user: req.user._id
        });

        res.status(200).json(notes);
    } catch (error) {
        res.status(500).json({
            message: "Unable to retrieve notes."
        });
    }
});

// POST /api/notes
// Create a note belonging to the logged-in user
router.post("/", async (req, res) => {
    try {
        const { title, content } = req.body;

        const note = await Note.create({
            title,
            content,
            user: req.user._id
        });

        res.status(201).json(note);
    } catch (error) {
        res.status(400).json({
            message: error.message
        });
    }
});

// PUT /api/notes/:id
// Update a note only if the logged-in user owns it
router.put("/:id", async (req, res) => {
    try {
        const note = await Note.findById(req.params.id);

        // Check whether the note exists
        if (!note) {
            return res.status(404).json({
                message: "No note found with this id!"
            });
        }

        // Verify note ownership
        if (note.user.toString() !== req.user._id.toString()) {
            return res.status(403).json({
                message: "User is not authorized to update this note."
            });
        }

        // Only allow title and content to be updated
        const { title, content } = req.body;

        if (title !== undefined) {
            note.title = title;
        }

        if (content !== undefined) {
            note.content = content;
        }

        // Save the updated note
        const updatedNote = await note.save();

        res.status(200).json(updatedNote);
    } catch (error) {
        if (
            error.name === "CastError" ||
            error.name === "ValidationError"
        ) {
            return res.status(400).json({
                message: error.message
            });
        }

        res.status(500).json({
            message: "Unable to update note."
        });
    }
});

// DELETE /api/notes/:id
// Delete a note only if the logged-in user owns it
router.delete("/:id", async (req, res) => {
    try {
        const note = await Note.findById(req.params.id);

        // Check whether the note exists
        if (!note) {
            return res.status(404).json({
                message: "No note found with this id!"
            });
        }

        // Verify note ownership
        if (note.user.toString() !== req.user._id.toString()) {
            return res.status(403).json({
                message: "User is not authorized to delete this note."
            });
        }

        // Delete the note
        await note.deleteOne();

        res.status(200).json({
            message: "Note deleted!"
        });
    } catch (error) {
        if (error.name === "CastError") {
            return res.status(400).json({
                message: "Invalid note ID."
            });
        }

        res.status(500).json({
            message: "Unable to delete note."
        });
    }
});

export default router;
