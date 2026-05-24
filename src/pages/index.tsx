import { Link, useOutletContext } from "react-router-dom";
import bgImage from "../assets/girlplaying.svg";
import "./index.css";
import { motion, type Variants } from "framer-motion";

const listVariants: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.15, // delay between each li
    },
  },
};

const itemVariants: Variants = {
  hidden: {
    opacity: 0,
    y: -20, // starts slightly higher
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
      ease: "easeOut",
    },
  },
};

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
      <motion.ul variants={listVariants} initial="hidden" animate="visible">
        <motion.li variants={itemVariants}>
          <Link to="/about" id="aboutLink">
            {t("STINKY TONGUES", "STINKY TONGUES")}
          </Link>
        </motion.li>
        <motion.li variants={itemVariants}>
          <Link to="/events" id="eventsLink">
            {t("EVENTS", "EVENEMENTEN")}
          </Link>
        </motion.li>
        {/* <li>
          <Link to="/research-recipes" id="researchRecipesLink">
            {t("RESEARCH AND RECIPES", "RESEARCH EN RECEPTEN")}
          </Link>
        </li> */}
        <motion.li variants={itemVariants}>
          <Link to="/pantry" id="pantryLink">
            {t("PANTRY", "VOORRAADKAST")}
          </Link>
        </motion.li>
        <motion.li variants={itemVariants}>
          <Link to="/archives" id="archiveLink">
            {t("ARCHIVE", "ARCHIEF")}
          </Link>
        </motion.li>

        <motion.li variants={itemVariants} className="exception">
          <a target="_blank" href="index.html">
            {t(
              "Fermentation research by Jihyun Gigi Park",
              "Fermentatieonderzoek door Jihyun Gigi Park",
            )}
          </a>

          <a target="_blank" href="https://www.thebirdtsang.com/">
            {t(
              "Clay research by Josiah Tsang",
              "Kleionderzoek door Josiah Tsang",
            )}
          </a>

          <a target="_blank" href="https://www.instagram.com/junexxyang/">
            {t(
              "Visual identity by June Jungeun Yang",
              "Visuele identiteit door June Jungeun Yang",
            )}
          </a>

          <a target="_blank" href="https://ozgurdenizkoldas.com">
            {t(
              "Web design by Özgür Deniz Koldaş",
              "Webontwerp door Özgür Deniz Koldaş",
            )}
          </a>
        </motion.li>
      </motion.ul>
    </div>
  );
}
