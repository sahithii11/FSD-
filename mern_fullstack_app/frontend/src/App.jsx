import { BrowserRouter, Routes, Route } from "react-router-dom";

import Header from "./components/Header.jsx";
import Home from "./components/Home.jsx";
import Post from "./components/Post.jsx";
import AddEditForm from "./components/AddEditForm.jsx";

import "./App.css";

function App() {
    return (
        <BrowserRouter>
            <Header />

            <div className="app-container">
                <Routes>
                    <Route path="/" element={<Home />} />

                    <Route path="/create-post" element={<AddEditForm />} />

                    <Route path="/update-post/:id" element={<AddEditForm />} />

                    <Route path="/posts" element={<Post />} />
                </Routes>
            </div>
        </BrowserRouter>
    );
}

export default App;