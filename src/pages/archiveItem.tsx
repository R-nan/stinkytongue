import "./archiveItem.css";
import yaml from "yaml";
import rawData from "../assets/data.yaml?raw";
import { getGallery } from "@/assets/galleries";
import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import TopBar from "@/components/TopBar";
import ModalSlideshow from "@/components/ModalSlideshow";
import { motion, Variants } from "framer-motion";

type ArchiveItem = {
  title: string;
  description: string;
  listImage: string;
  imageFolder: string;
  slug: string;
  hasEvent: boolean;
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

export default function ArchiveItem() {
  const { slug } = useParams();

  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const data = yaml.parse(rawData);
  // const archiveImages = data.
  const archiveItem: ArchiveItem = data.archives.find(
    (item: ArchiveItem) => item.slug === slug,
  );

  if (!archiveItem) {
    return <div>Archive not found</div>;
  }

  const images = getGallery(archiveItem.imageFolder) as string[];

  return (
    <>
      <div className="archive-item-page">
        <TopBar />

        <div className="archive-item">
          <div className="archive-item-heading">{archiveItem.title}</div>
          <div className="archive-item-description">
            {archiveItem.description}
            {archiveItem.hasEvent && (
              <Link to={`/events/${archiveItem.slug}`}>
                <button>To Event Page</button>
              </Link>
            )}
          </div>
          <motion.div
            className="archive-item-gallery"
            variants={listVariants}
            initial="hidden"
            animate="visible"
          >
            {images.map((image: string, index) => {
              return (
                <motion.div
                  key={image}
                  className="archive-item-gallery-item"
                  onClick={() => setActiveIndex(index)}
                  variants={itemVariants}
                >
                  <img src={image} alt="" />
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </div>
      {activeIndex !== null && (
        <ModalSlideshow
          images={images}
          initialSlide={activeIndex}
          onClose={() => setActiveIndex(null)}
        />
      )}
    </>
  );
}
