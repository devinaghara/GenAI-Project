import { BrowserRouter, Routes, Route } from "react-router-dom";
import React from "react";
import Navbar from "./components/Navbar";
import TextGenerator from "./pages/TextGenerator";
import TextSummarizer from "./pages/TextSummarizer";
import ImageGenerator from "./pages/ImageGenerator";
import "./App.css";

function App() {
  return (
    <BrowserRouter>
      <div className="app">
        <Navbar />
        <main className="main-content">
          <Routes>
            <Route path="/" element={<TextGenerator />} />
            <Route path="/summarizer" element={<TextSummarizer />} />
            <Route path="/image" element={<ImageGenerator />} />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  );
}

export default App;
