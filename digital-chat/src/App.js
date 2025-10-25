import React, { useState } from "react";
import "./App.css";

const botResponses = [
  "Hello! I am your digital assistant 🤖",
  "How can I help you today?",
  "Coding is magic! ✨",
  "Keep learning, keep growing 🌱",
  "I can chat all day long! 😎",
];

function App() {
  const [messages, setMessages] = useState([
    { from: "bot", text: "Hi! I am your AI Chatbot 🤖" },
  ]);
  const [input, setInput] = useState("");

  const sendMessage = () => {
    if (!input) return;

    // Add user message
    setMessages([...messages, { from: "user", text: input }]);
    
    // Simulate bot response
    const botReply =
      botResponses[Math.floor(Math.random() * botResponses.length)];
    
    setTimeout(() => {
      setMessages(prev => [...prev, { from: "bot", text: botReply }]);
    }, 800); // slight delay for realism

    setInput("");
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter") sendMessage();
  };

  return (
    <div className="chat-app">
      <h1>💻 Digital AI Chatbot</h1>
      <div className="chat-box">
        {messages.map((msg, index) => (
          <div
            key={index}
            className={`message ${msg.from === "bot" ? "bot" : "user"}`}
          >
            {msg.text}
          </div>
        ))}
      </div>
      <div className="input-box">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyPress={handleKeyPress}
          placeholder="Type your message..."
        />
        <button onClick={sendMessage}>Send</button>
      </div>
    </div>
  );
}

export default App;
