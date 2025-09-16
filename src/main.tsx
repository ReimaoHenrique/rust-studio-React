import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { ThemeProvider } from "./components/ThemeProvider";
import TableList from "./pages/TableList";
import TablePage from "./pages/TablePage";
import "./index.css";

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <ThemeProvider defaultTheme="system" storageKey="rust-studio-theme">
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<TableList />} />
          <Route path="/table/:name" element={<TablePage />} />
        </Routes>
      </BrowserRouter>
    </ThemeProvider>
  </React.StrictMode>
);
