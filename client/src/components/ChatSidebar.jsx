import React, { useState } from "react";
import "./chatside.css";

const ChatSidebar = ({ chats, activeChat, setActiveChat, setMessages, startNewChat, setChats }) => {
  
  const [menuOpen, setMenuOpen] = useState(null); 
  const [editMode, setEditMode] = useState(null);
  const [editText, setEditText] = useState("");

  const openChat = (chat) => {
    setActiveChat(chat.id);
    setMessages(chat.messages);
    setMenuOpen(null);
  };

  const deleteChat = (id) => {
    setChats(prev => prev.filter(chat => chat.id !== id));
    setMenuOpen(null);

    if (activeChat === id) {
      setActiveChat(null);
      setMessages([]);
    }
  };

  const saveEdit = (id) => {
    if (!editText.trim()) return;

    setChats(prev =>
      prev.map(chat =>
        chat.id === id ? { ...chat, title: editText } : chat
      )
    );

    setEditMode(null);
    setMenuOpen(null);
  };

  return (
    <div className="chat-sidebar">

      <button className="new-chat-btn" onClick={startNewChat}>
        + New Chat
      </button>

      <div className="history-section">
        <p className="history-title">Recent Chats</p>

        {chats.length === 0 && <p className="empty">No chats yet</p>}

        {chats.map(chat => (
          <div 
            key={chat.id} 
            className={`history-item-wrapper ${activeChat === chat.id ? "active" : ""}`}
          >
            
            {/* MAIN CHAT ITEM */}
            <div 
              className="history-item" 
              onClick={() => openChat(chat)}
            >
              {editMode === chat.id ? (
                <input 
                  value={editText}
                  onChange={(e) => setEditText(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && saveEdit(chat.id)}
                  autoFocus
                />
              ) : (
                chat.title
              )}
            </div>

            {/* 3 DOTS BUTTON */}
            <div className="dots" onClick={() =>
              setMenuOpen(menuOpen === chat.id ? null : chat.id)
            }>
              ⋮
            </div>

            {/* DROPDOWN MENU */}
            {menuOpen === chat.id && (
              <div className="menu">
                <p 
                  onClick={() => {
                    setEditMode(chat.id);
                    setEditText(chat.title);
                  }}
                >
                  ✏ Rename
                </p>
                <p onClick={() => deleteChat(chat.id)}>🗑 Delete</p>
              </div>
            )}

          </div>
        ))}
      </div>
    </div>
  );
};

export default ChatSidebar;