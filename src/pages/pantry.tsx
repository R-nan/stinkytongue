import TopBar from "@/components/TopBar";
import "./pantry.css";
import Ingredient from "@/components/Ingredient";
import { useState } from "react";
import { HoverData } from "@/components/Ingredient";
import GlobalHoverReveal from "@/components/GlobalHoverReveal";
import WobblyLine1, { WobblyLine2, WobblyLine3 } from "@/components/WobblyLine";
import PantryPots from "@/components/PantryPots";

type Language = "en" | "nl";

type Props = {
  language: Language;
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

  const rawImages = import.meta.glob("../assets/ingredients/*/*/list-image.*", {
    eager: true,
    import: "default",
  });

  const ingredients = Object.entries(rawImages).map(([path, image]) => {
    // extract folder name
    const match = path.match(/ingredients\/([^/]+)\/([^/]+)\//);

    const category = match?.[1] ?? "unknown";
    const slug = match?.[2] ?? "unknown";

    // titleize
    const name = slug
      .replace(/[-_]/g, " ")
      .replace(/\b\w/g, (char) => char.toUpperCase());

    return {
      category,
      slug,
      name,
      image: image as string,
    };
  });

  const [hovered, setHovered] = useState<HoverData | null>(null);

  return (
    <div className="pantry-page">
      <TopBar />
      <h2 className="largetext">{content[language].title}</h2>

      <div className="shelf-ferment">
        <WobblyLine1 />
        <div className="shelf-tape">FERMENTATION LAB</div>
      </div>

      <div className="pantry-self">
        <PantryPots pantryType={"ferment"} image={""} />
      </div>

      <div className="shelf-clay">
        <WobblyLine2 />
        <div className="shelf-tape">CLAY AND VESSELS</div>
      </div>

      <div className="pantry-self">
        <PantryPots pantryType={"clay"} image={""} />
      </div>

      <WobblyLine3 />
    </div>
  );
}
