import { useState } from "react";
import React from "react";
import { summarizeText } from "../services/api";

function TextSummarizer() {
    const [text, setText] = useState("");
    const [result, setResult] = useState("");
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    const handleSummarize = async () => {
        if (!text.trim()) {
            setError("Please enter text to summarize");
            return;
        }

        if (text.trim().split(/\s+/).length < 20) {
            setError("Please enter at least 20 words to summarize");
            return;
        }

        setLoading(true);
        setError("");
        setResult("");

        try {
            const response = await summarizeText(text);
            setResult(response);
        } catch (err) {
            console.error("Summarization error:", err);
            setError(
                err.response?.data?.error ||
                err.response?.data?.detail?.error ||
                "Failed to summarize. Please try again."
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="page-container">
            <div className="page-header">
                <h1>📝 Text Summarizer</h1>
                <p>Condense long articles, documents, or text into concise summaries</p>
            </div>

            <div className="input-section">
                <textarea
                    className="prompt-input large"
                    placeholder="Paste your long text here... (articles, documents, essays, etc.)"
                    value={text}
                    onChange={(e) => setText(e.target.value)}
                    rows={8}
                />

                <div className="word-count">
                    Word count: {text.trim() ? text.trim().split(/\s+/).length : 0}
                </div>

                <button
                    className="generate-btn"
                    onClick={handleSummarize}
                    disabled={loading}
                >
                    {loading ? "Summarizing..." : "Summarize"}
                </button>
            </div>

            {error && <div className="error-message">{error}</div>}

            {result && (
                <div className="result-section">
                    <h3>Summary:</h3>
                    <p className="result-text">{result}</p>
                </div>
            )}
        </div>
    );
}

export default TextSummarizer;
