import React, { useState } from "react";
import { motion } from "framer-motion";
import "./App.css";

const quotes = [
  "Dream big. Start small. Act now.",
  "Code is poetry, and logic is rhythm.",
  "Every great idea begins with curiosity.",
  "Stay curious, stay humble, stay unstoppable.",
  "Even stars need darkness to shine."
];

function App() {
  const [quote, setQuote] = useState(quotes[0]);

  const newQuote = () => {
    const random = Math.floor(Math.random() * quotes.length);
    setQuote(quotes[random]);
  };

  return (
    <div className="app">
      <motion.div
        key={quote}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="quote-box"
      >
        <h2>"{quote}"</h2>
      </motion.div>
      <button onClick={newQuote}>✨ Inspire Me ✨</button>
    </div>
  );
}

export default App;
