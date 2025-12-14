import express from "express";
import mongoose from "mongoose";
import dotenv from "dotenv";
import cors from "cors";
import { GoogleGenerativeAI } from "@google/generative-ai";
import uploadRoute from "./routes/upload.js";
import authRoute from "./routes/auth.js"
import chatRoute from "./routes/chat.js"

dotenv.config();
const app = express();

app.use(cors({ origin: "http://localhost:5173", credentials: true }));
app.use(express.json());

// Cloudinary + multer already in uploadRoute

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" });

// Chat endpoint (text + optional image URL)
app.post("/api/chat", async (req, res) => {
  try {
    const { text, imageUrl } = req.body; // accept text + image URL
    if (!text && !imageUrl) return res.status(400).json({ reply: "No input provided" });

    // Create prompt for AI
    let prompt = text || "";
    if (imageUrl) prompt += `\nImage: ${imageUrl}`;

    const result = await model.generateContent(prompt);
    const aiReply = result.response.text();

    res.json({ success: true, reply: aiReply });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, reply: "AI error" });
  }
});

// Upload route
app.use("/api/upload", uploadRoute);
app.use("/api/auth",authRoute)
app.use("/api/chat", chatRoute);

const connect = async () => {
  try {
    await mongoose.connect(process.env.MONGO);
    console.log("Connected to mongo db");
  } catch (err) {
    console.log(err);
  }
};
connect();

app.listen(8000, () => console.log("Server running on port 8000"));
