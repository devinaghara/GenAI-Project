import { useState } from "react";
import React from "react";
import { generateImageHF } from "../services/api";

function ImageGenerator() {
    const [prompt, setPrompt] = useState("");
    const [provider, setProvider] = useState("pollinations"); // pollinations or huggingface
    const [imageUrl, setImageUrl] = useState("");
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    const handleGenerate = async () => {
        if (!prompt.trim()) {
            setError("Please enter a prompt");
            return;
        }

        setLoading(true);
        setError("");
        setImageUrl("");

        try {
            if (provider === "pollinations") {
                // Pollinations - Direct URL (no API needed!)
                const encodedPrompt = encodeURIComponent(prompt);
                const url = `https://image.pollinations.ai/prompt/${encodedPrompt}?width=512&height=512&nologo=true`;
                setImageUrl(url);
            } else {
                // Hugging Face - Call our backend
                const response = await generateImageHF(prompt);
                setImageUrl(response);
            }
        } catch (err) {
            console.error("Image generation error:", err);
            setError(
                err.response?.data?.error ||
                err.response?.data?.detail?.error ||
                "Failed to generate image. Please try again."
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="page-container">
            <div className="page-header">
                <h1>🎨 Image Generator</h1>
                <p>Create stunning images from text descriptions using AI</p>
            </div>

            <div className="input-section">
                {/* Provider Toggle */}
                <div className="provider-toggle">
                    <button
                        className={`toggle-btn ${provider === "pollinations" ? "active" : ""}`}
                        onClick={() => setProvider("pollinations")}
                    >
                        <span className="provider-icon">⚡</span>
                        Pollinations
                        <span className="provider-tag free">Free & Fast</span>
                    </button>
                    <button
                        className={`toggle-btn ${provider === "huggingface" ? "active" : ""}`}
                        onClick={() => setProvider("huggingface")}
                    >
                        <span className="provider-icon">🤗</span>
                        Hugging Face
                        <span className="provider-tag quality">High Quality</span>
                    </button>
                </div>

                <div className="provider-info">
                    {provider === "pollinations" ? (
                        <p>💡 <strong>Pollinations:</strong> Instant generation, no API key needed. Uses FLUX model.</p>
                    ) : (
                        <p>💡 <strong>Hugging Face:</strong> Higher quality with Stable Diffusion XL. Requires API key in .env</p>
                    )}
                </div>

                <textarea
                    className="prompt-input"
                    placeholder="Describe the image you want... (e.g., A futuristic city at sunset with flying cars)"
                    value={prompt}
                    onChange={(e) => setPrompt(e.target.value)}
                    rows={3}
                />

                <button
                    className="generate-btn"
                    onClick={handleGenerate}
                    disabled={loading}
                >
                    {loading ? "Generating..." : "Generate Image"}
                </button>
            </div>

            {error && <div className="error-message">{error}</div>}

            {(imageUrl || loading) && (
                <div className="result-section image-result">
                    <h3>Generated Image:</h3>
                    <div className="image-container">
                        {loading ? (
                            <div className="image-loading">
                                <div className="spinner"></div>
                                <p>Creating your image...</p>
                            </div>
                        ) : (
                            <img
                                src={imageUrl}
                                alt={prompt}
                                onLoad={() => setLoading(false)}
                                onError={() => {
                                    setError("Failed to load image. Try again.");
                                    setImageUrl("");
                                }}
                            />
                        )}
                    </div>
                    {imageUrl && !loading && (
                        <a
                            href={imageUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="download-btn"
                        >
                            Open Full Size
                        </a>
                    )}
                </div>
            )}
        </div>
    );
}

export default ImageGenerator;
