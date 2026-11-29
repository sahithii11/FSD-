import { useState } from "react";

function App() {
  const [color, setColor] = useState("red");

  const handleBlue = () => setColor("blue");
  const handleGreen = () => setColor("green");
  const handleYellow = () => setColor("yellow");

  return (
    <div style={{ backgroundColor: color, padding: "40px" }}>
      <h2>React State and Events</h2>

      <button onClick={handleBlue}>Blue</button>
      <button onClick={handleGreen}>Green</button>
      <button onClick={handleYellow}>Yellow</button>
    </div>
  );
}

export default App;