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
      title: "🧸 Childhood Memories",
      text: "याद है दीवाली वाला सीन, जब हम पटाखे का मसाला निकालकर जला रहे थे और अचानक वो फट गया था… और तूने मेरा बाल जला दिया था बावली 😭🔥",
    },
    {
      title: "🎓 School & College",
      text: "याद है वो दिन जब तीनों एक ही बाइक पर बैठकर जाते थे, और वापसी में रेस लगाते थे कि सबसे पहले घर कौन पहुँचेगा 😄",
    },
    {
      title: "😂 Funny Moments",
      text: "याद है जब गुस्से में मैंने कहा था कि अब खाना नहीं खाऊँगा, लेकिन रात को भूख ऐसी लगी कि चुपचाप रसोई में गया। जैसे ही फ्रिज खोला, दूध का डिब्बा नीचे गिर गया और पूरी घरवाली नींद से उठ गई 😂",
    },
    {
      title: "💖 Always Together",
      text: "चाहे मैंने कितनी भी गलतियाँ की हों, चाहे कितनी भी बार परेशान किया हो… तुमने हर बार मेरा साथ दिया।",
    },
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
        onClick={() => navigate("/page4")}
      >
        Open My Heart 💖
      </button>
    </div>
  );
}
