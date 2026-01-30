import React, { useState } from "react";
import "./MiniChatApp.css";

function MiniChatApp() {
  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState([]);

  const sendMessage = () => {
    if (message.trim() === "") return;
    setMessages([...messages, message]);
    setMessage("");
  };

  const deleteMessage = (indexToDelete) => {
    setMessages(messages.filter((_, index) => index !== indexToDelete));
  };

  return (
    <div className="chat-wrapper">
      <h2 className="chat-title">Mini Chat App</h2>

      <div className="chat-container">
        <input
          type="text"
          placeholder="Type your message..."
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          className="chat-input"
        />
        <button onClick={sendMessage} className="send-btn">
          Send
        </button>
      </div>

      <div className="messages">
        {messages.map((msg, index) => (
          <div key={index} className="message">
            <span className="message-text">{msg}</span>
            <span
              className="delete-icon"
              onClick={() => deleteMessage(index)}
              title="Delete message"
            >
              🗑️
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

export default MiniChatApp;
