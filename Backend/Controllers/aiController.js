import aiService from "../services/aiService.js";

// Text Generation - POST /api/generate
export const generateText = async (req, res) => {
    try {
        const data = await aiService.generateText(req.body.prompt);
        res.json(data);
    } catch (err) {
        console.error("Generate Error:", err.response?.data || err.message);
        res.status(err.response?.status || 500).json(err.response?.data || { error: "AI service unavailable" });
    }
};

// Text Summarization - POST /api/summarize
export const summarizeText = async (req, res) => {
    try {
        const data = await aiService.summarizeText(req.body.text);
        res.json(data);
    } catch (err) {
        console.error("Summarize Error:", err.response?.data || err.message);
        res.status(err.response?.status || 500).json(err.response?.data || { error: "AI service unavailable" });
    }
};

// Image Generation - POST /api/generate-image
export const generateImage = async (req, res) => {
    try {
        const data = await aiService.generateImage(req.body.prompt);
        res.json(data);
    } catch (err) {
        console.error("Image Generate Error:", err.response?.data || err.message);
        res.status(err.response?.status || 500).json(err.response?.data || { error: "Image generation failed" });
    }
};
