import TopBar from "@/components/TopBar";
import yaml from "yaml";
import rawData from "../assets/data.yaml?raw";
import { motion, type Variants } from "framer-motion";
import { Link } from "react-router-dom";
import "./archive.css";

export type ArchiveItemType = {
  title: string;
  description: string;
  listImage: string;
  imageFolder: string;
  slug: string;
};

const listVariants: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.1,
    },
  },
};

const itemVariants: Variants = {
  hidden: {
    opacity: 0,
    y: -15,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.8,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

export default function Archive() {
  const data = yaml.parse(rawData);
  const archiveItems = data.archives.map((archiveItem: ArchiveItemType) => {
    const allImages = import.meta.glob(`../assets/images/archives/**/*`, {
      eager: true,
      import: "default",
    });

    const listImage = Object.entries(allImages)
      .filter(([path]) => path.includes(`/${archiveItem.slug}/list-image.jpeg`))
      .map(([, url]) => url);

    return (
      <motion.li key={archiveItem.slug} variants={itemVariants}>
        <Link
          to={`/archives/${archiveItem.slug}`}
          className="archive-list-link"
        >
          <div
            className="archive-list-item-background"
            style={{
              backgroundImage: "url(" + listImage[0] + ")",
              backgroundColor: "white",
            }}
          ></div>
          <div className="archive-list-info">
            <span className="archive-list-title">{archiveItem.title}</span>
          </div>
        </Link>
      </motion.li>
    );
  });
  return (
    <div className="archive-page">
      <TopBar />
      <h2 className="heading">ARCHIVE</h2>

      <motion.ul
        className="archive-list"
        variants={listVariants}
        initial="hidden"
        animate="visible"
      >
        {archiveItems}
      </motion.ul>
      <svg>
        <defs>
          <filter id="noise1">
            <feTurbulence
              type="fractalNoise"
              baseFrequency="0.05"
              numOctaves="4"
            />
            <feDisplacementMap in="SourceGraphic" scale="5" />
          </filter>
          <filter id="noise2">
            <feTurbulence
              type="fractalNoise"
              baseFrequency="0.04"
              numOctaves="4"
            />
            <feDisplacementMap in="SourceGraphic" scale="5" />
          </filter>
          <filter id="noise3">
            <feTurbulence
              type="fractalNoise"
              baseFrequency="0.06"
              numOctaves="4"
            />
            <feDisplacementMap in="SourceGraphic" scale="5" />
          </filter>
        </defs>
      </svg>
    </div>
  );
}
