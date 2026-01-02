import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "./loader.css";

export default function Loader() {
  const [showButton, setShowButton] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const interval = setInterval(() => {
      const heart = document.createElement("div");
      heart.className = "floating-heart";
      heart.innerText = Math.random() > 0.5 ? "💖" : "💗";
      heart.style.left = Math.random() * 100 + "vw";
      heart.style.fontSize = 16 + Math.random() * 24 + "px";
      document.body.appendChild(heart);

      setTimeout(() => heart.remove(), 8000);
    }, 400);

    const timer = setTimeout(() => {
      setShowButton(true);
    }, 3000);

    return () => {
      clearInterval(interval);
      clearTimeout(timer);
    };
  }, []);

  return (
    <div className="page">
      <div className="card-loader">
        <img src="/peach-cat.gif" className="hero-imge" />

        <h1 className="h1-loader">Loading something special 💕</h1>

        <div className="line-loader">
          <span></span>
        </div>

        {showButton && (
          <button
            className="continue-btne"
            onClick={() => navigate("/page1")}
          >
            Check Your Cuteness 💖
          </button>
        )}
      </div>
    </div>
  );
}
