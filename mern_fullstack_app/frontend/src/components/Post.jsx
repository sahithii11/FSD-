import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

const API_URL = "http://localhost:3000/api/v1/posts";

function Post() {
    const [posts, setPosts] = useState([]);
    const navigate = useNavigate();

    // Fetch all posts
    const fetchPosts = async () => {
        try {
            const response = await fetch(API_URL);
            const result = await response.json();

            if (!response.ok) {
                throw new Error(result.message);
            }

            setPosts(result.data);

        } catch (error) {
            console.log("Error fetching posts:", error);
        }
    };

    useEffect(() => {
        fetchPosts();
    }, []);

    // Edit post
    const handleEdit = (id) => {
        navigate(`/update-post/${id}`);
    };

    // Delete post
    const handleDelete = async (id) => {
        const confirmDelete = window.confirm(
            "Are you sure you want to delete this post?"
        );

        if (!confirmDelete) return;

        try {
            const response = await fetch(`${API_URL}/${id}`, {
                method: "DELETE"
            });

            const result = await response.json();

            if (!response.ok) {
                throw new Error(result.message);
            }

            alert(result.message);

            fetchPosts();

        } catch (error) {
            alert(error.message);
        }
    };

    return (
        <div className="posts-container">
            <h2>My Posts</h2>

            {posts.length === 0 ? (
                <p>No posts available. Create your first post!</p>
            ) : (
                posts.map((post) => (
                    <div className="post-card" key={post._id}>
                        <h3>{post.title}</h3>

                        <p>{post.content}</p>

                        <button onClick={() => handleEdit(post._id)}>
                            Edit
                        </button>

                        <button onClick={() => handleDelete(post._id)}>
                            Delete
                        </button>
                    </div>
                ))
            )}
        </div>
    );
}

export default Post;