import { Link } from "react-router-dom";
import snailImage from "@/assets/snail.svg";
import "./Snail.css";

export default function Snail() {
  return (
    <div className="snail-container">
      <Link to="/" className="snail-link">
        <img src={snailImage} alt="" className="snail" aria-hidden="true" />
      </Link>
    </div>
  );
}
