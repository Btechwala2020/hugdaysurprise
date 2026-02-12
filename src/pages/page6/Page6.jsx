import React, { useState } from "react";
import { useEffect } from "react";
import "./page6.css";

const HugPage = () => {
  const [open, setOpen] = useState(false);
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
  return (
    <div className="hug-container">
      {!open ? (
        <button className="open-btn" onClick={() => setOpen(true)}>
          Open Your Hug 🤗
        </button>
      ) : (
        <div className="card-page4">
             <img src="/peluk.gif" className="hero-imge" />
          <h2>Happy Hug Day My Lifeline 💖</h2>

          <p>
            If I could, I would pause the world for a second,
            just to hold you a little longer in my arms.
          </p>

          <p>
            Every hug from you feels like home,
            like all my worries disappear in that one moment. 🤍
          </p>

          <div className="emojis">🤗💞🌸</div>

          <div className="love-text">
            My arms are always open for you ❤️
          </div>
        </div>
      )}
    </div>
  );
};

export default HugPage;
