import express from "express";
import {
  getMessages,
  saveFaqMessages,
  generateAiResponse,
} from "../controllers/chatController.js";

const router = express.Router();

router.get("/messages", getMessages);
router.post("/faq-messages", saveFaqMessages);
router.post("/ai-chat", generateAiResponse);

export default router;