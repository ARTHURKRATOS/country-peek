import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import { ThemeProvider } from "./context/ThemeContext";
import { BrowserRouter } from "react-router-dom"; // ✅ ADD THIS
import "./styles/index.css";

ReactDOM.createRoot(document.getElementById("root")).render(
  <BrowserRouter> {/* ✅ WRAP APP */}
    <ThemeProvider>
      <App />
    </ThemeProvider>
  </BrowserRouter>
);