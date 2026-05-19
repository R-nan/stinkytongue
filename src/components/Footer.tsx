import { Link } from "react-router-dom";
import "./Footer.css";
import logoImage from "@/assets/cabbage-white.png";
import IconInstagram from "./icons/IconInstagram";
import afkImage from "@/assets/afk-white.png";

export default function Footer() {
  //instagram
  //email

  return (
    <footer className="footer">
      <div className="footer-logo-container">
        STINKY T
        <img src={logoImage} alt="Home" className="footer-logo rotating" />
        NGUES
      </div>
      <div className="social">
        <a href="https://www.instagram.com/stinkytongues/">
          <IconInstagram />
        </a>
      </div>
      <div className="support">
        Supported by:{" "}
        <a href="https://www.amsterdamsfondsvoordekunst.nl/">
          <img src={afkImage} />
        </a>
      </div>
    </footer>
  );
}
