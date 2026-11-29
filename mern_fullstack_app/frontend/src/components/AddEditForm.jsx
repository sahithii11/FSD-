import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";

const API_URL = "http://localhost:3000/api/v1/posts";

function AddEditForm() {
    const [title, setTitle] = useState("");
    const [content, setContent] = useState("");

    const navigate = useNavigate();
    const { id } = useParams();

    // Load existing post when editing
    useEffect(() => {
        if (id) {
            fetch(`${API_URL}/${id}`)
                .then((res) => res.json())
                .then((result) => {
                    if (result.data) {
                        setTitle(result.data.title);
                        setContent(result.data.content);
                    }
                })
                .catch((error) => console.log(error));
        }
    }, [id]);

    const handleSubmit = async (e) => {
        e.preventDefault();

        const postData = {
            title,
            content
        };

        try {
            const response = await fetch(
                id ? `${API_URL}/${id}` : API_URL,
                {
                    method: id ? "PUT" : "POST",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify(postData)
                }
            );

            const result = await response.json();

            if (!response.ok) {
                throw new Error(result.message || "Something went wrong");
            }

            alert(result.message);

            setTitle("");
            setContent("");

            navigate("/posts");

        } catch (error) {
            alert(error.message);
        }
    };

    return (
        <div className="form-container">
            <h2>{id ? "Edit Post" : "Add Form"}</h2>

            <form onSubmit={handleSubmit}>
                <label>Title</label>

                <input
                    type="text"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    placeholder="Enter title"
                    required
                />

                <label>Content</label>

                <textarea
                    value={content}
                    onChange={(e) => setContent(e.target.value)}
                    placeholder="Enter content"
                    required
                />

                <button type="submit">
                    {id ? "Update" : "Add"}
                </button>
            </form>
        </div>
    );
}

export default AddEditForm;