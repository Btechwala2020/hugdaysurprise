import React, { useEffect, useState, useRef } from "react";
import { useNavigate } from "react-router-dom";
import "./page7.css";

export default function HugGame() {
  const [score, setScore] = useState(0);
  const [items, setItems] = useState([]);
  const [hardMode, setHardMode] = useState(false);
  const navigate = useNavigate();
  const bgMusic = useRef(null);

  // Start background music once
  useEffect(() => {
    bgMusic.current = new Audio("/bg.mp3");
    bgMusic.current.loop = true;
    bgMusic.current.volume = 0.4;
    bgMusic.current.play().catch(() => {});
  }, []);

  // Spawn hugs
  useEffect(() => {
    const interval = setInterval(() => {
      setItems((prev) => [
        ...prev,
        {
          id: Date.now(),
          left: Math.random() * 80 + 10,
          duration: hardMode
            ? Math.random() * 1.5 + 1
            : Math.random() * 2 + 2
        }
      ]);
    }, hardMode ? 400 : 600);

    return () => clearInterval(interval);
  }, [hardMode]);

  // Win condition
  useEffect(() => {
    if (score >= 15) {
      setTimeout(() => {
        navigate("/win");
      }, 600);
    }

    if (score >= 10) {
      setHardMode(true);
    }
  }, [score, navigate]);

  const catchItem = (id) => {
    setItems((prev) => prev.filter((item) => item.id !== id));
    setScore((prev) => prev + 1);

    // vibration
    if (navigator.vibrate) navigator.vibrate(100);

    // click sound
    const pop = new Audio("/pop.mp3");
    pop.play().catch(() => {});
  };

  return (
    <div className={`game-wrapper ${score >= 12 ? "near-win" : ""}`}>
      <div className="game-card">
        <h2>Catch My Hugs 💕</h2>

        <div className="progress-bar">
          <div
            className="progress-fill"
            style={{ width: `${(score / 15) * 100}%` }}
          ></div>
        </div>

        <p>{score} / 15 Hugs</p>

        {hardMode && <span className="hard-mode">🔥 Hard Mode</span>}
      </div>

      {items.map((item) => (
        <img
          key={item.id}
          src="/hug.png"
          alt="hug"
          className="falling-image"
          style={{
            left: `${item.left}%`,
            animationDuration: `${item.duration}s`
          }}
          onClick={() => catchItem(item.id)}
        />
      ))}
    </div>
  );
}
