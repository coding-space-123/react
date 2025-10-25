import React, { useState, useEffect } from "react";
import "./App.css";

const botResponses = [
  "Hello! I am your AI assistant 🤖",
  "Coding is magical ✨",
  "Keep learning, keep growing 🌱",
  "I can chat all day long 😎",
  "Be curious, explore the world 🌏",
];

function App() {
  const [messages, setMessages] = useState([
    { from: "bot", text: "Hi! I am your AI assistant 🤖", typing: false },
  ]);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);

  const sendMessage = () => {
    if (!input) return;

    // Add user message
    setMessages([...messages, { from: "user", text: input }]);
    setInput("");

    // Show bot typing
    setIsTyping(true);

    setTimeout(() => {
      const botReply = botResponses[Math.floor(Math.random() * botResponses.length)];
      setMessages(prev => [...prev, { from: "bot", text: botReply }]);
      setIsTyping(false);
    }, 1000); // 1-second typing delay
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter") sendMessage();
  };

  return (
    <div className="chat-container">
      <h1>💻 Futuristic AI Chat</h1>
      <div className="chat-box">
        {messages.map((msg, idx) => (
          <div key={idx} className={`message ${msg.from}`}>
            {msg.text}
          </div>
        ))}
        {isTyping && <div className="message bot typing">Typing...</div>}
      </div>
      <div className="input-box">
        <input
          type="text"
          placeholder="Type your message..."
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyPress={handleKeyPress}
        />
        <button onClick={sendMessage}>Send</button>
      </div>
    </div>
  );
}

export default App;
