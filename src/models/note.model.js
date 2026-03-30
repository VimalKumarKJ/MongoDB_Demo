import mongoose from "mongoose";

const noteSchema = new mongoose.Schema(
    {
        text: {
            type: String,
            required: [true, "Text is required"],
            unique: true,
            trim: true
        },
        completed: {
            type: Boolean,
            default: false
        },
    },
    {timestamps: true},
);

//indexes
noteSchema.index({ completed: 1 }); // for /notes?completed=true
noteSchema.index({createdAt: -1}); // for /notes?completed=true
noteSchema.index({text: "text"}); // for search

export const Note = mongoose.model("Note", noteSchema);