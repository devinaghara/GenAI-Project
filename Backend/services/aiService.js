import axios from "axios";
import config from "../config/index.js";

class AIService {
    constructor() {
        this.baseUrl = config.aiServiceUrl;
    }

    async callEndpoint(endpoint, data) {
        const response = await axios.post(`${this.baseUrl}${endpoint}`, data);
        return response.data;
    }

    async generateText(prompt) {
        return this.callEndpoint("/generate", { prompt });
    }

    async summarizeText(text) {
        return this.callEndpoint("/summarize", { text });
    }

    async generateImage(prompt) {
        return this.callEndpoint("/generate-image", { prompt });
    }
}

export default new AIService();
