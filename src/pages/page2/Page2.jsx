import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "./page2.css";

const messages = [
 "You are my comfort hug 💕",
"My sunshine on dark days ✨",
"My partner in everything 💫",
"My forever love 💖"

];

export default function LoveReveal() {
  const [revealed, setRevealed] = useState([]);
  const navigate = useNavigate();

  const revealNext = () => {
    if (revealed.length < messages.length) {
      setRevealed([...revealed, messages[revealed.length]]);
    }
  };

  useEffect(() => {
    const interval = setInterval(() => {
      const heart = document.createElement("div");
      heart.className = "floating-heart";
      heart.innerText = Math.random() > 0.5 ? "💗" : "💗";
      heart.style.left = Math.random() * 100 + "vw";
      heart.style.fontSize = 16 + Math.random() * 24 + "px";
      heart.style.animationDuration = 4 + Math.random() * 4 + "s";

      document.body.appendChild(heart);

      setTimeout(() => {
        heart.remove();
      }, 8000);
    }, 400);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="love-wrapper">
      <div className="heart-glow">💗</div>

      <h1 className="title">Just for you</h1>
      <p className="subtitle">Tap each one to reveal</p>

      <div className="list">
        {messages.map((text, i) => (
          <div
            key={i}
            className={`item ${revealed.includes(text) ? "show" : ""}`}
            onClick={revealNext}
          >
            {revealed.includes(text) ? text : "💖💝💖"}
          </div>
        ))}
      </div>

      <button
        className="more-btn"
        onClick={() => navigate("/page3")}
      >
        See more →
      </button>
    </div>
  );
}
