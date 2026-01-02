import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "./page1.css";

export default function CutenessMeter() {
  const [value, setValue] = useState(0);
  const [showWarning, setShowWarning] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    let count = 0;

    const interval = setInterval(() => {
      count += 2;
      setValue(count);

      if (count >= 80) setShowWarning(true);
      if (count >= 100) clearInterval(interval);
    }, 40);

    return () => clearInterval(interval);
  }, []);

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
    <div className="page">
      <div className="card-page1">
        <img src="/cutee.gif" alt="cute" className="hero-imgee" />

        <h1 className="h1-page1">Measuring Your Cuteness 💖</h1>

        <div className="meter">
          <div className="fill" style={{ width: `${value}%` }}></div>
        </div>

        {value < 100 && <p className="percent">{value}%</p>}

        {value >= 100 && (
          <>
            <p className="warning-text">⚠️ Warning: Too Cute To Handle 💖</p>

            <button
              className="continue-btn"
              onClick={() => navigate("/page2")}
            >
              Continue 💗
            </button>
          </>
        )}
      </div>
    </div>
  );
}
