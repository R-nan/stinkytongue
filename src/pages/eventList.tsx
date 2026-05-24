import TopBar from "@/components/TopBar";
import "./eventList.css";
import yaml from "yaml";
import rawData from "../assets/data.yaml?raw";
import { Link } from "react-router-dom";
import { motion, type Variants } from "framer-motion";

type Language = "en" | "nl";

type Props = {
  language: Language;
};

export type EventType = {
  title: string;
  slug: string;
  description: string;
  location: string;
  month: number;
  year: number;
  day: number;
  time: string;
  signupLink: string;
  mapLink: string;
  images: string;
  listImage: string;
  archived: boolean;
};

const listVariants: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.3,
      delayChildren: 0.2,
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

export default function EventList({ language }: Props) {
  const content = {
    en: {
      title: "EVENTS",
      description: "Check out our upcoming workshops and other events :)",
    },
    nl: {
      title: "EVENEMENTEN",
      description: "Bekijk onze aankomende workshops en andere evenementen :)",
    },
  };

  const data = yaml.parse(rawData);
  // date, title, location, type of event, past event
  const now = new Date();

  const events = data.events.map((event: EventType) => {
    const date = new Date(event.year, event.month, event.day);
    let formattedDate = date.toLocaleDateString("en-US", {
      weekday: "long",
      month: "short",
      day: "numeric",
    });
    const hasPassed = date ? date.getTime() < now.getTime() : false;

    if (!event.year || !event.month || !event.day) {
      formattedDate = "Date and time to be confirmed";
    }

    return (
      <motion.li
        key={event.slug}
        variants={itemVariants}
        className={hasPassed ? "event-past" : ""}
      >
        <Link to={`/events/${event.slug}`} className="event-list-link">
          <div
            className="event-list-item-background"
            style={{
              backgroundImage: "url(" + event.listImage + ")",
              backgroundColor: "white",
            }}
          ></div>
          <div className="event-list-info">
            <span className="event-list-title">{event.title}</span>
            <span className="event-list-location">{event.location}</span>
            <span className="event-list-subtitle">{formattedDate}</span>
          </div>
        </Link>
      </motion.li>
    );
  });

  return (
    <div className="events-page">
      <TopBar />
      <h2 className="heading">{content[language].title}</h2>
      <p className="description">{content[language].description}</p>

      <motion.ul
        className="event-list"
        variants={listVariants}
        initial="hidden"
        animate="visible"
      >
        {events}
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
