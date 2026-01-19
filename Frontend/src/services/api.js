import axios from "axios";

const API_URL = "http://localhost:5000/api";

export const generateText = async (prompt) => {
  const res = await axios.post(`${API_URL}/generate`, { prompt });
  return res.data.result;
};

export const summarizeText = async (text) => {
  const res = await axios.post(`${API_URL}/summarize`, { text });
  return res.data.result;
};

export const generateImageHF = async (prompt) => {
  const res = await axios.post(`${API_URL}/generate-image`, { prompt });
  return res.data.image_url;
};
