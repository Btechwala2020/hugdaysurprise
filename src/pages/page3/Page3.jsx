import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "./page3.css";

export default function Memories() {
  const [activeMemory, setActiveMemory] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const interval = setInterval(() => {
      const heart = document.createElement("div");
      heart.className = "floating-heart";
      heart.innerText = Math.random() > 0.5 ? "💖" : "💗";
      heart.style.left = Math.random() * 100 + "vw";
      heart.style.fontSize = 16 + Math.random() * 24 + "px";
      heart.style.animationDuration = 4 + Math.random() * 4 + "s";

      document.body.appendChild(heart);

      setTimeout(() => heart.remove(), 8000);
    }, 400);

    return () => clearInterval(interval);
  }, []);

  const memories = [
   {
  title: "🤗 Our First Hug",
  text: "याद है वो पहली बार जब मैंने तुम्हें गले लगाया था… उस एक पल में ऐसा लगा जैसे सारी दुनिया रुक गई हो और बस हम दोनों ही रह गए हों 💞"
},
{
  title: "🌸 My Safe Place",
  text: "जब भी मैं परेशान होता हूँ, तुम्हारा एक छोटा सा hug सारी टेंशन दूर कर देता है। तुम्हारी बाहों में ही मुझे सबसे ज़्यादा सुकून मिलता है 💕"
},
{
  title: "😂 Cute Moments",
  text: "याद है जब तुम गुस्से में कहती हो 'मुझसे बात मत करो', लेकिन दो मिनट बाद खुद ही आकर गले लग जाती हो… वही सबसे प्यारा moment होता है 😘"
},
{
  title: "💖 Forever With You",
  text: "चाहे दुनिया कुछ भी कहे, चाहे कितनी भी मुश्किलें आएं… मैं हमेशा तुम्हें ऐसे ही गले लगाकर हर चीज़ से बचाऊँगा। तुम मेरी आज भी हो, और हमेशा रहोगी 🤍"
}

  ];

  return (
    <div className="memory-page">
      <h2 className="memory-title">Some Beautiful Memories</h2>

      <div className="memory-grid">
        {memories.map((item, index) => (
          <div
            key={index}
            className="memory-card"
            onClick={() => setActiveMemory(item)}
          >
            <span className="emoji">{item.title.split(" ")[0]}</span>
            <p>{item.title}</p>
          </div>
        ))}
      </div>

      {activeMemory && (
        <div className="popup-overlay" onClick={() => setActiveMemory(null)}>
          <div
            className="popup-box"
            onClick={(e) => e.stopPropagation()}
          >
            <h3>{activeMemory.title}</h3>
            <p>{activeMemory.text}</p>
            <button onClick={() => setActiveMemory(null)}>Close</button>
          </div>
        </div>
      )}

      {/* ✅ NAVIGATE INSTEAD OF window.location */}
      <button
        className="bottom-btne"
        onClick={() => navigate("/page6")}
      >
        Open My Heart 💖
      </button>
    </div>
  );
}
