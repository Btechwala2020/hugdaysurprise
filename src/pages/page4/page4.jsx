import { useState } from "react";
import { useEffect } from "react";

import "./page4.css";

export default function CuteMessage() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const interval = setInterval(() => {
      const heart = document.createElement("div");
      heart.className = "floating-heart";
      heart.innerText = Math.random() > 0.5 ? "💖" : "💗";

      heart.style.left = Math.random() * 100 + "vw";
      heart.style.fontSize = 16 + Math.random() * 24 + "px";
      heart.style.animationDuration = 4 + Math.random() * 4 + "s";

      document.body.appendChild(heart);

      setTimeout(() => {
        heart.remove();
      }, 8000);
    }, 400); // ❤️ speed

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="cute-wrapper">
      {!show && (
        <button className="open-btn" onClick={() => setShow(true)}>
          💖 Tap to Open 💖
        </button>
      )}

      {show && (
        <div className="card-page4">
          <h2>💌 For You</h2>

          <p>
            याद है वो दिन जब हम बिना वजह हँसते थे 😄  
            छोटी-छोटी बातों पर लड़ते थे 🤭  
            और फिर कुछ ही देर में सब भूल जाते थे 💕  
            <br /><br />
            सच में… तू मेरी ज़िंदगी का सबसे प्यारा हिस्सा है 💗
          </p>
          <p className="love-text">Love You Behna 💖</p>


          <div className="emojis">
            💖 💫 💕 🥰 💞
          </div>
        </div>
      )}
    </div>
  );
}
