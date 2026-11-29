import Todo from "../models/todoModel.js";

export const createTodo = async (req, res) => {
    try {
        const { todo, category } = req.body;

        const newTodo = await Todo.create({
            todo,
            category,
            user: req.user.userId
        });

        res.status(201).json({
            message: "Todo created successfully",
            data: newTodo
        });

    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

export const getTodos = async (req, res) => {
    try {
        const todos = await Todo.find({
            user: req.user.userId
        });

        res.json(todos);

    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

export const getTodoById = async (req, res) => {
    try {
        const todo = await Todo.findOne({
            _id: req.params.id,
            user: req.user.userId
        });

        if (!todo) {
            return res.status(404).json({
                message: "Todo not found"
            });
        }

        res.json(todo);

    } catch (error) {
        res.status(400).json({ error: error.message });
    }
};

export const updateTodo = async (req, res) => {
    try {
        const todo = await Todo.findOneAndUpdate(
            {
                _id: req.params.id,
                user: req.user.userId
            },
            req.body,
            { new: true }
        );

        if (!todo) {
            return res.status(404).json({
                message: "Todo not found"
            });
        }

        res.json(todo);

    } catch (error) {
        res.status(400).json({ error: error.message });
    }
};

export const deleteTodo = async (req, res) => {
    try {
        const todo = await Todo.findOneAndDelete({
            _id: req.params.id,
            user: req.user.userId
        });

        if (!todo) {
            return res.status(404).json({
                message: "Todo not found"
            });
        }

        res.json({
            message: "Todo deleted successfully"
        });

    } catch (error) {
        res.status(400).json({ error: error.message });
    }
};