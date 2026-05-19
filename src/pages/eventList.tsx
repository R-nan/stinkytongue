import TopBar from "@/components/TopBar";
import "./eventList.css";
import yaml from "yaml";
import rawData from "../assets/data.yaml?raw";
import { Link } from "react-router-dom";

type Language = "en" | "nl";

type Props = {
  language: Language;
};

type Event = {
  title: string;
  slug: string;
  description: string;
  location: string;
  dateTime: string;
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

      <ul className="event-list">
        {data.events.map((event: Event) => (
          <li
            key={event.slug}
            style={{
              backgroundImage: "url(" + event.listImage + ")",
              backgroundColor: "white",
            }}
          >
            <Link to={`/${event.slug}`} className="event-link">
              <div className="event-info">
                <span className="event-title">{event.title}</span>
                <span className="location">{event.location}</span>
                <span className="subtitle">{event.dateTime}</span>
              </div>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
