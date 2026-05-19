import TopBar from "@/components/TopBar";
import "./event.css";
import yaml from "yaml";
import rawData from "../assets/data.yaml?raw";
import { Link, useParams } from "react-router-dom";
import { EventType } from "@/pages/eventList";
import DOMPurify from "dompurify";
import IconCalendar from "@/components/icons/IconCalendar";
import IconMapPin from "@/components/icons/IconMapPin";

type Language = "en" | "nl";

type Props = {
  language: Language;
};

export default function Event({ language }: Props) {
  const { slug } = useParams();

  const data = yaml.parse(rawData);
  // date, title, location, type of event, past event
  const event: EventType = data.events.find(
    (event: EventType) => event.slug === slug,
  );

  if (!event) {
    return <div>Event not found</div>;
  }

  const date = new Date(event.year, event.month, event.day);
  let formattedDateShort = date.toLocaleDateString("en-US", {
    weekday: "short",
    month: "short",
    day: "numeric",
  });

  let formattedDateLong = date.toLocaleDateString("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
  });

  if (!event.year || !event.month || !event.day) {
    formattedDateShort = "TBD";
    formattedDateLong = "TBD";
  }

  const safeDescription = DOMPurify.sanitize(event.description);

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
    <div className="event-page">
      <TopBar />
      <div className="hero">
        <div
          className="hero-image"
          style={{ backgroundImage: "url(" + event.listImage + ")" }}
        ></div>
        <div className="hero-text">{formattedDateShort}</div>
      </div>
      <div className="event-summary">
        <div className="event-title">{event.title}</div>
        <div className="event-time-location">
          <div className="event-time">
            <IconCalendar /> {formattedDateLong}
          </div>
          <a href={event.mapLink} className="event-location">
            <IconMapPin />
            {event.location}
          </a>
        </div>
        <div
          className="event-description"
          dangerouslySetInnerHTML={{ __html: safeDescription }}
        ></div>
        <iframe
          src={event.mapLink}
          height="450"
          className="map"
          allowFullScreen={false}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        ></iframe>
      </div>
    </div>
  );
}
