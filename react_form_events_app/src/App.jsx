import { useState } from "react";
import "./App.css";

function App() {
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [branch, setBranch] = useState("");
    const [message, setMessage] = useState("");

    const handleSubmit = (e) => {
        e.preventDefault();
        setMessage("Registration Successful!");
    };

    return (
        <div className="container">
            <h2>Student Registration Form</h2>

            <form onSubmit={handleSubmit}>
                <label>Name:</label>

                <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Enter your name"
                    required
                />

                <label>Email:</label>

                <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter your email"
                    required
                />

                <label>Branch:</label>

                <select
                    value={branch}
                    onChange={(e) => setBranch(e.target.value)}
                    required
                >
                    <option value="">Select Branch</option>
                    <option value="CSE">CSE</option>
                    <option value="CSE - IoT">CSE - IoT</option>
                    <option value="CSE - Cyber Security">
                        CSE - Cyber Security
                    </option>
                    <option value="ECE">ECE</option>
                    <option value="EEE">EEE</option>
                </select>

                <button type="submit">Submit</button>
            </form>

            {message && (
                <div className="result">
                    <h3>{message}</h3>
                    <p>Name: {name}</p>
                    <p>Email: {email}</p>
                    <p>Branch: {branch}</p>
                </div>
            )}
        </div>
    );
}

export default App;