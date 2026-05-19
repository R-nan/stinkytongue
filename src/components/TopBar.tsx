import { Link } from "react-router-dom";
import logoImage from "@/assets/cabbage.png";
import "./TopBar.css";

export default function TopBar() {
  return (
    <header className="topbar">
      <Link to="/" className="topbar-logo-link">
        STINKY T
        <img src={logoImage} alt="Home" className="topbar-logo rotating" />
        NGUES
      </Link>
    </header>
  );
}
