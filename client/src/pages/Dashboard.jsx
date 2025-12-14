import { useState, useRef, useEffect } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import "./Dashboard.css";
import { askGemini } from "../utils/gemini.js";
import { toast } from "react-toastify";
import ChatSidebar from "../components/ChatSidebar.jsx";

function Dashboard({ user, token }) {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [selectedFile, setSelectedFile] = useState(null);
  const [showIntro, setShowIntro] = useState(true);
  const [loading, setLoading] = useState(false);

  const [chats, setChats] = useState([]); // All chats
  const [activeChat, setActiveChat] = useState(null); // Current chat id

  const navigate = useNavigate();
  const chatEndRef = useRef(null);

  // Scroll Bottom
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  // Start new chat
  const startNewChat = () => {
    const newChat = {
      id: Date.now(),
      title: "New Chat",
      messages: [],
    };
    setChats((prev) => [newChat, ...prev]);
    setActiveChat(newChat.id);
    setMessages([]);
    setShowIntro(true);
  };

  // Save message inside correct chat
  const updateChatMessages = (updatedMessages) => {
    setChats((prev) =>
      prev.map((chat) =>
        chat.id === activeChat ? { ...chat, messages: updatedMessages } : chat
      )
    );
  };


  // Send Message
  const handleSend = async () => {
    if (!input.trim() && !selectedFile) return;

    if (!activeChat) startNewChat();

    setShowIntro(false);

    // Image Upload
    let imageUrl = null;
    if (selectedFile) {
      const formData = new FormData();
      formData.append("file", selectedFile);

      try {
        const res = await axios.post(
          "http://localhost:8000/api/upload",
          formData
        );
        imageUrl = res.data.url;
        setSelectedFile(null);
      } catch {
        return toast.error("Image upload failed");
      }
    }

    const userText = input || "🖼️ Image sent";

    const newMsgList = [...messages, { sender: "user", text: userText }];
    setMessages(newMsgList);
    updateChatMessages(newMsgList);

    
    setInput("");

    const botPlaceholder = [
      ...newMsgList,
      { sender: "bot", text: "", loading: true },
    ];
    setMessages(botPlaceholder);
    updateChatMessages(botPlaceholder);

    setLoading(true);

    const reply = await askGemini(userText, imageUrl);


    let index = 0;
    let typed = "";

    const interval = setInterval(() => {
      typed += reply[index];
      index++;

      const updated = botPlaceholder.map((m, i) =>
        i === botPlaceholder.length - 1 ? { sender: "bot", text: typed } : m
      );

      setMessages(updated);
      updateChatMessages(updated);

      if (index >= reply.length) clearInterval(interval);
    }, 25);

    setLoading(false);
  };

  return (
    <>
      <div className="dashboard-layout">
        <div className={`sidebar-wrapper ${user ? "show" : ""}`}>
          {/* -------- SIDEBAR -------- */}
          {user && (
            <ChatSidebar
              chats={chats}
              activeChat={activeChat}
              setActiveChat={setActiveChat}
              setMessages={setMessages}
              startNewChat={startNewChat}
              setChats={setChats}
            />
          )}
        </div>

        <div className={`chat-main-area ${user ? "shift" : "full"}`}>
          {/* HEADER */}
          <header className="header">
            <div className="logo-area" onClick={() => navigate("/")}>
              <h1>🩺 HealthMate</h1>
              <p>Sehat ka Smart Dost</p>
            </div>

            <div className="auth-links">
              {user ? (
                <span>{user.firstName}</span>
              ) : (
                <>
                  <button onClick={() => navigate("/signin")}>Sign In</button>
                  <button onClick={() => navigate("/create")}>
                    Create Account
                  </button>
                </>
              )}
            </div>
          </header>

          {/* CHAT WINDOW */}
          <main className="chat-box">
            {showIntro && (
              <div className="intro-message">
                Your AI HealthMate — Smart Care, Anytime, Anywhere.
              </div>
            )}

            {messages.map((msg, i) => (
              <div key={i} className={`message ${msg.sender}`}>
                {msg.loading ? (
                  <span className="loading-dots">
                    <span></span>
                    <span></span>
                    <span></span>
                  </span>
                ) : (
                  msg.text
                )}
              </div>
            ))}

            <div ref={chatEndRef} />
          </main>

          {/* INPUT */}
          <footer className="input-area">
            <label className="file-upload">
              📎
              <input
                type="file"
                onChange={(e) => setSelectedFile(e.target.files[0])}
              />
            </label>

            {selectedFile && (
              <div className="file-preview">
                <img
                  src={URL.createObjectURL(selectedFile)}
                  className="preview-img"
                />
                <span
                  className="remove-img"
                  onClick={() => setSelectedFile(null)}
                >
                  ×
                </span>
              </div>
            )}

            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleSend()}
              placeholder="Type your message..."
            />

            <button
              onClick={handleSend}
              disabled={!input.trim() && !selectedFile}
            >
              ➤
            </button>
          </footer>
        </div>
      </div>
    </>
  );
}

export default Dashboard;