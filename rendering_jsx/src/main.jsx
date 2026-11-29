import { createRoot } from "react-dom/client";

// JavaScript variables
const name = "Ravi";
const age = 25;

// Template literal
const greeting = `Hello, my name is ${name} and I am ${age} years old`;

// Inline style object
const myStyle = {
    color: "red",
    fontSize: "20px"
};

// JSX elements
const element = (
    <div>
        <h1>JSX Render App</h1>

        <p>{greeting}</p>

        <p>Name: {name}</p>

        <p>Age: {age}</p>

        <h3 style={myStyle}>Welcome to React JSX!</h3>
    </div>
);

// Render JSX
createRoot(document.getElementById("root")).render(element);