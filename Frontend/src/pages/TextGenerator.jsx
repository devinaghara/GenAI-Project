import { useState } from "react";
import React from "react";
import { generateText } from "../services/api";

function TextGenerator() {
  const [prompt, setPrompt] = useState("");
  const [result, setResult] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleGenerate = async () => {
    if (!prompt.trim()) {
      setError("Please enter a prompt");
      return;
    }

    setLoading(true);
    setError("");
    setResult("");

    try {
      const response = await generateText(prompt);
      setResult(response);
    } catch (err) {
      console.error("Generation error:", err);
      setError(
        err.response?.data?.error ||
        err.response?.data?.detail?.error ||
        "Failed to generate. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="page-container">
      <div className="page-header">
        <h1>✨ Text Generator</h1>
        <p>Generate creative text, stories, code, and more using AI</p>
      </div>

      <div className="input-section">
        <textarea
          className="prompt-input"
          placeholder="Enter your prompt... (e.g., Write a poem about the ocean)"
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
          rows={4}
        />

        <button
          className="generate-btn"
          onClick={handleGenerate}
          disabled={loading}
        >
          {loading ? "Generating..." : "Generate"}
        </button>
      </div>

      {error && <div className="error-message">{error}</div>}

      {result && (
        <div className="result-section">
          <h3>Result:</h3>
          <p className="result-text">{result}</p>
        </div>
      )}
    </div>
  );
}

export default TextGenerator;
