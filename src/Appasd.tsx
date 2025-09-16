import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import TableList from "./pages/TableList";
import TablePage from "./pages/TablePage";
import "./index.css";

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<TableList />} />
        <Route path="/table/:name" element={<TablePage />} />
      </Routes>
    </BrowserRouter>
  </React.StrictMode>
);
