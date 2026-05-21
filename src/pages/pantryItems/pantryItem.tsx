import TopBar from "@/components/TopBar";
import { useParams } from "react-router-dom";
import yaml from "yaml";
import "./pantryItem.css";

import rawData from "../../assets/data.yaml?raw";
import Slideshow from "@/components/Slideshow";
import WildClayPage from "./wild-clay";

type Language = "en" | "nl";
type PantryItem = {
  title: string;
  slug: string;
  type: string;
  listImage: string;
  slideshowImages: string;
  ingredients: string[];
  instructions: string[];
};

type Props = {
  language: Language;
};

export default function PantryItem({ language }: Props) {
  const { slug } = useParams();

  if (slug === "wild-clay") {
    return <WildClayPage />;
  }
  const data = yaml.parse(rawData);
  // date, title, location, type of event, past event
  const pantryItem: PantryItem = data.pantry.find(
    (pantryItem: PantryItem) => pantryItem.slug === slug,
  );

  if (!pantryItem) {
    return <div>Pantry item not found</div>;
  }

  return (
    <div className="pantry-item-page">
      <TopBar />

      <div className="hero">
        <div className="hero-text">{pantryItem.title}</div>
        <div
          className="hero-image"
          style={{ backgroundImage: "url(" + pantryItem.listImage + ")" }}
        ></div>
      </div>
      <div className="pantry-item-content">
        <div className="pantry-item-ingredients">
          <div className="pantry-item-heading">Ingredients</div>
          <div className="pantry-item-list-container">
            {pantryItem.ingredients.map((ingredient: string) => {
              return <div className="pantry-item-ingredient">{ingredient}</div>;
            })}
          </div>
        </div>
        <div className="pantry-item-instructions">
          <div className="pantry-item-heading">Instructions</div>
          <div className="pantry-item-list-container">
            {pantryItem.instructions.map((instruction: string) => {
              return (
                <div className="pantry-item-instruction">{instruction}</div>
              );
            })}
          </div>
        </div>

        {pantryItem.slideshowImages && (
          <div className="pantry-item-slideshow">
            <Slideshow imageFolder={pantryItem.slideshowImages} />
          </div>
        )}
      </div>
    </div>
  );
}
