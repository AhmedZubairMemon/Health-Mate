import chat from "../models/chat.js";


export const getChat = async (req,res) =>{
    try {
    const chat = await chat.findOne({ userId: req.params.userId });
    return res.json(chat?.messages || []);
  } catch (err) {
    return res.status(500).json({ message: "Error loading chat history" });
  }
}

export const postChat = async (req, res) =>{
    try {
    const { userId, sender, text } = req.body;

    let chat = await chat.findOne({ userId });

    if (!chat) {
      chat = new chat({ userId, messages: [] });
    }

    chat.messages.push({ sender, text });
    await chat.save();

    return res.json({ status: true });
  } catch (err) {
    return res.status(500).json({ message: "Error saving chat" });
  }
}