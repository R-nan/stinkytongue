import TopBar from "@/components/TopBar";
import "./about.css";

type Language = "en" | "nl";

type Props = {
  language: Language;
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
      <h2 className="largetext">{content[language].title}</h2>

      <div className="gap"></div>

      <div className="column">
        <p className="text about-body">{content[language].body}</p>
      </div>
    </div>
  );
}
