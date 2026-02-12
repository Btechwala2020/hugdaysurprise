import { useNavigate } from "react-router-dom";
import "./page5.css";

export default function Page5({ audioRef }) {
  const navigate = useNavigate();

  const handleClick = async () => {
    try {
      await audioRef.current.play();
      navigate("/loader");
    } catch (e) {
      console.log("Autoplay blocked");
    }
  };

  return (
    <div className="page">
      <div className="card-page1">
        <img
          src="/hello.gif"
          alt="cute"
          className="hero-imgee"
        />

        <h1 className="h1-page1">Hey My Cutiepie</h1>

        <p className="percent">
          Do you even know how cute you are?
        </p>

        <button className="continue-btn" onClick={handleClick}>
          Open My Heart 💗
        </button>
      </div>
    </div>
  );
}
