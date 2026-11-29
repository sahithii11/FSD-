import { Link } from "react-router-dom";

function Header() {
    return (
        <header className="header">
            <h2>Welcome to My Blog</h2>

            <nav>
                <Link to="/">Home</Link>

                <Link to="/create-post">Create Post</Link>

                <Link to="/posts">View Posts</Link>
            </nav>
        </header>
    );
}

export default Header;