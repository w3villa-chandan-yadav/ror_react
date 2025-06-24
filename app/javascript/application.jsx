import React from "react";
import { createRoot } from "react-dom/client";

function App() {
  console.log("helllllllllo")
  return <h1>Hello from React inside Rails!</h1>;
}

const container = document.getElementById("root");
const root = createRoot(container);
root.render(<App />);
