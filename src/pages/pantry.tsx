import TopBar from "@/components/TopBar";
import "./pantry.css";
import WobblyLine1, { WobblyLine2, WobblyLine3 } from "@/components/WobblyLine";
import PantryPots from "@/components/PantryPots";
import { motion, Variants } from "framer-motion";

type Language = "en" | "nl";

type Props = {
  language: Language;
};

const container = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.2,
    },
  },
};

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 25 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.7,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

export default function Pantry({ language }: Props) {
  const content = {
    en: {
      title: "PANTRY",
      bodyTitle: "PANTRY for Stinky Tongues",
      body: "Currently we are reinterpreting fermentation traditions by working with the Dutch climate, soil, and local farmers — along with exploring adaptation, transformation, and coexistence. Through this process, we share our work with the community and reflect together on what it means to coexist.",
    },
    nl: {
      title: "VOORRAADKAST",
      bodyTitle: "Voorraadkast voor Stinky Tongues",
      body: "Op dit moment herinterpreteren we fermentatietradities in samenhang met het Nederlandse klimaat, de bodem en lokale boeren — terwijl we aanpassing, transformatie en co-existentie verkennen.",
    },
  };

  return (
    <motion.div
      className="pantry-page"
      initial="hidden"
      animate="visible"
      variants={container}
    >
      <TopBar />
      <motion.h2 className="largetext" variants={fadeUp}>
        {content[language].title}
      </motion.h2>
      <motion.div variants={fadeUp} transition={{ delay: 0.2 }}>
        <div className="shelf-ferment">
          <WobblyLine1 />
          <div className="shelf-tape">FERMENTATION LAB</div>
        </div>
      </motion.div>

      <motion.div variants={fadeUp} transition={{ delay: 0.8 }}>
        <div className="pantry-shelf">
          <PantryPots pantryType={"ferment"} />
        </div>
      </motion.div>
      <motion.div variants={fadeUp} transition={{ delay: 0.3 }}>
        <div className="shelf-clay">
          <WobblyLine2 />
          <div className="shelf-tape">CLAY AND VESSELS</div>
        </div>
      </motion.div>
      <motion.div variants={fadeUp} transition={{ delay: 0.9 }}>
        <div className="pantry-shelf">
          <PantryPots pantryType={"clay"} />
        </div>
      </motion.div>

      <motion.div variants={fadeUp} transition={{ delay: 0.4 }}>
        <WobblyLine3 />
      </motion.div>
    </motion.div>
  );
}
