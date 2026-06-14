import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import { BrowserRouter } from "react-router-dom";
import AutherProvider from "./context/AutherProvider.jsx";

createRoot(document.getElementById("root")).render(
  <BrowserRouter>
    <AutherProvider>
      <div className="dark:bg-slate-900dark:text-white">
        <App />
      </div>
    </AutherProvider>
  </BrowserRouter>,
);
