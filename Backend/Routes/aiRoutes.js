import { Router } from "express";
import { generateText, summarizeText, generateImage } from "../Controllers/aiController.js";

const router = Router();

router.post("/generate", generateText);
router.post("/summarize", summarizeText);
router.post("/generate-image", generateImage);

export default router;
