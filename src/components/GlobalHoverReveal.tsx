import "./GlobalHoverReveal.css";

import { AnimatePresence, motion } from "framer-motion";

type HoverData = {
  image: string;
  name: string;
  x: number;
  y: number;
};

type Props = {
  hovered: HoverData | null;
};

export default function GlobalHoverReveal({ hovered }: Props) {
  return (
    <AnimatePresence>
      {hovered && (
        <motion.div
          className="hover-reveal"
          initial={{
            opacity: 0,
            scale: 0.95,
            x: hovered.x,
            y: hovered.y,
          }}
          animate={{
            opacity: 1,
            scale: 1,
            x: hovered.x,
            y: hovered.y,
          }}
          exit={{
            opacity: 0,
            scale: 0.95,
          }}
          transition={{
            duration: 0.2,
            ease: "easeOut",
          }}
        >
          <div className="hover-reveal-inner">
            <img src={hovered.image} alt={hovered.name} />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
