import TopBar from "@/components/TopBar";
import "./about.css";
import { motion, type Variants } from "framer-motion";

type Language = "en" | "nl";

type Props = {
  language: Language;
};

const fadeUp: Variants = {
  hidden: {
    opacity: 0,
    y: 30,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 1.5,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

export default function About({ language }: Props) {
  const content = {
    en: {
      title:
        "STINKY TONGUES is a collective, setting out to bridge migrants and local communities in Amsterdam by introducing and highlighting narratives from an Asian diasporic lens.",
      body: "Currently we are reinterpreting fermentation traditions by working with the Dutch climate, soil, and local farmers — along with exploring adaptation, transformation, and coexistence. Through this process, we share our work with the community and reflect together on what it means to coexist.",
    },
    nl: {
      title:
        "STINKY TONGUES is een kunst- en onderzoeksproject, momenteel gevestigd in Amsterdam, NL.",
      body: "Op dit moment herinterpreteren we fermentatietradities in samenhang met het Nederlandse klimaat, de bodem en lokale boeren — terwijl we aanpassing, transformatie en co-existentie verkennen.",
    },
  };

  return (
    <div className="about-page">
      <TopBar />
      <motion.h2
        className="largetext"
        variants={fadeUp}
        initial="hidden"
        animate="visible"
      >
        {content[language].title}
      </motion.h2>
      <div className="gap"></div>

      <div className="column">
        <motion.p
          className="text about-body"
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          transition={{
            delay: 0.2,
            duration: 0.8,
            ease: [0.22, 1, 0.36, 1],
          }}
        >
          {content[language].body}
        </motion.p>
      </div>

      <div className="gap"></div>
    </div>
  );
}
