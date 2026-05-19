import TopBar from "@/components/TopBar";
import "./eventList.css";
import yaml from "yaml";
import rawData from "../assets/data.yaml?raw";
import { Link } from "react-router-dom";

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

  const events = data.events.map((event: EventType) => {
    const date = new Date(event.year, event.month, event.day);
    let formattedDate = date.toLocaleDateString("en-US", {
      weekday: "long",
      month: "short",
      day: "numeric",
    });

    if (!event.year || !event.month || !event.day) {
      formattedDate = "Date and time to be confirmed";
    }

    return (
      <li key={event.slug}>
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
      </li>
    );
  });

  //delete newsletter
  //recall agenda to events
  //archive on bottom of home
  // archive is photos
  // grid of photos
  // description of photo
  // workshop m
  // change to recepie page to Pantry
  // zoomed in image with pot silouette
  //
  return (
    <div className="events-page">
      <TopBar />
      <h2 className="heading">{content[language].title}</h2>
      <p className="description">{content[language].description}</p>

      <ul className="event-list">{events}</ul>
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
