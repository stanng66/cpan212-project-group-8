import mongoose from "mongoose";

// title location content all required
const notebookSchema = new mongoose.Schema(
    {
        title: {
            type: String,
            required: true,
            trim: true,
            minlength: [3, "Title must be at least 3 characters long"],
            maxlength: [150, "Title cannot exceed 150 characters"],
            cast: false
        },
        location: {
            type: String,
            required: true,
            trim: true,
            minlength: [3, "Location must be at least 3 characters long"],
            maxlength: [150, "Location cannot exceed 150 characters"],
            cast: false
        },
        content: {
            type: String,
            required: true,
            trim: true,
            minlength: [3, "Content must be at least 3 characters long"],   
            maxlength: [2000, "Content cannot exceed 2000 characters"],
            cast: false
        },
        createdBy: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true
        }
    },
    {
        timestamps: true,
        toJSON: {
            virtuals: true,
            transform(_document, returnedObject) {
                returnedObject.id = returnedObject._id.toString();
                delete returnedObject._id;
                delete returnedObject.__v;
                return returnedObject;
            }
        }
    }
);

notebookSchema.index({ location: 1, createdAt: -1 });
notebookSchema.index({ title: 1 });

const Notebook = mongoose.model("Notebook", notebookSchema);

export default Notebook;
