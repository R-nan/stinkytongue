import { Link, useOutletContext } from "react-router-dom";
import bgImage from "../assets/girlplaying.svg";
import "./index.css";

export default function Index() {
  const { language } = useOutletContext<{
    language: "en" | "nl";
  }>();

  const t = (en: string, nl: string) => (language === "en" ? en : nl);

  return (
    <div className="home-page">
      <div className="image-overlay">
        <img src={bgImage} />
      </div>

      <ul>
        <li>
          <Link to="/about" id="aboutLink">
            {t("STINKY TONGUES", "STINKY TONGUES")}
          </Link>
        </li>
        <li>
          <Link to="/events" id="eventsLink">
            {t("EVENTS", "EVENEMENTEN")}
          </Link>
        </li>
        <li>
          <Link to="/research-recipes" id="researchRecipesLink">
            {t("RESEARCH AND RECIPES", "RESEARCH EN RECEPTEN")}
          </Link>
        </li>
        <li>
          <Link to="/pantry" id="pantryLink">
            {t("PANTRY", "VOORRAADKAST")}
          </Link>
        </li>
        <li>
          <a href="archive.html">{t("ARCHIVE", "ARCHIEF")}</a>
        </li>

        <div className="gap"></div>

        <li className="exception">
          <a target="_blank" href="index.html">
            {t(
              "Fermentation research by Jihyun Gigi Park",
              "Fermentatieonderzoek door Jihyun Gigi Park",
            )}
          </a>

          <div className="gap"></div>

          <a target="_blank" href="https://www.thebirdtsang.com/">
            {t(
              "Clay research by Josiah Tsang",
              "Kleionderzoek door Josiah Tsang",
            )}
          </a>

          <div className="gap"></div>

          <a target="_blank" href="https://www.instagram.com/junexxyang/">
            {t(
              "Visual identity by June Jungeun Yang",
              "Visuele identiteit door June Jungeun Yang",
            )}
          </a>

          <div className="gap"></div>

          <a target="_blank" href="https://ozgurdenizkoldas.com">
            {t(
              "Web design by Özgür Deniz Koldaş",
              "Webontwerp door Özgür Deniz Koldaş",
            )}
          </a>
        </li>
      </ul>
    </div>
  );
}
