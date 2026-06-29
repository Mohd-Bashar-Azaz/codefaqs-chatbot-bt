import { GoogleGenerativeAI } from "@google/generative-ai";
import Message from "../models/Message.js";

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

// GET /api/messages - Fetch history based on mode
export const getMessages = async (req, res) => {
  try {
    const { mode } = req.query;
    const messages = await Message.find({ mode }).sort({ createdAt: 1 });
    res.json(messages);
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch messages" });
  }
};


// POST /api/faq-messages - Save FAQ messages
export const saveFaqMessages = async (req, res) => {
  try {
    const { userMessage, botMessage } = req.body;
    await Message.insertMany([
      { text: userMessage, sender: "user", mode: "FAQ" },
      { text: botMessage, sender: "bot", mode: "FAQ" },
    ]);
    res.json({ success: true });
  } catch (error) {
    res.status(500).json({ error: "Failed to save FAQ messages" });
  }
};


// POST /api/ai-chat - Generate AI response and save conversation
export const generateAiResponse = async (req, res) => {
  try {
    const { message } = req.body;

    const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" });
    const result = await model.generateContent(message);
    const aiResponseText = result.response.text();

    await Message.insertMany([
      { text: message, sender: "user", mode: "AI" },
      { text: aiResponseText, sender: "bot", mode: "AI" },
    ]);

    res.json({ answer: aiResponseText });
  } catch (error) {
    console.error("Gemini API Error:", error);
    const statusCode = error.status || 500;
    const statusText = error.statusText || "Internal Server Error";
    let errorMessage = error.message || "Failed to process AI chat";

    const match = errorMessage.match(/\[\d{3}\s[^\]]+\]\s*(.*?)(?:\s*\[\{|$)/);
    if (match && match[1]) {
      errorMessage = match[1].trim();
    }

    res.status(statusCode).json({
      error: `Error ${statusCode} (${statusText}): ${errorMessage}`,
    });
  }
};