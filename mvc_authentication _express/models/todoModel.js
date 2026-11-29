import mongoose from "mongoose";

const todoSchema = new mongoose.Schema({
    todo: String,
    category: String,
    completed: {
        type: Boolean,
        default: false
    },
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User"
    }
});

const Todo = mongoose.model("Todo", todoSchema);

export default Todo;