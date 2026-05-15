import TopBar from "@/components/TopBar";
import "./research_recipes.css";
import Ingredient from "@/components/Ingredient";
import { useState } from "react";
import { HoverData } from "@/components/Ingredient";
import GlobalHoverReveal from "@/components/GlobalHoverReveal";

type Language = "en" | "nl";

type Props = {
  language: Language;
};

export default function ResearchRecipes({ language }: Props) {
  const content = {
    en: {
      title: "RESEARCH AND RECIPES",
      bodyTitle: "Recipe for a Stinky Tongue",
      body: "Currently we are reinterpreting fermentation traditions by working with the Dutch climate, soil, and local farmers — along with exploring adaptation, transformation, and coexistence. Through this process, we share our work with the community and reflect together on what it means to coexist.",
    },
    nl: {
      title: "RESEARCH EN RECEPTEN",
      bodyTitle: "Recipe for a Stinky Tongue",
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
    <div className="research-recipes-page">
      <TopBar />
      <h2 className="largetext">{content[language].title}</h2>

      <div className="gap"></div>

      <div className="paper white">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          version="1.1"
          width="100%"
          height="300px"
        >
          <defs>
            <filter id="filter">
              <feTurbulence
                baseFrequency="0.12"
                numOctaves="5"
                type="fractalNoise"
                result="result1"
              />
              <feDisplacementMap
                in2="result1"
                scale="10"
                result="result2"
                xChannelSelector="R"
                in="SourceGraphic"
              />
            </filter>
          </defs>
          <rect filter="url(#filter)" width="100%" height="100%" x="0" y="0" />
        </svg>
        <div className="tape-section"></div>
        <div className="text research-recipes-body">
          <div className="title">{content[language].bodyTitle}</div>
          <ul className="ingredients">
            Ingredients:
            {ingredients.map((ingredient) => (
              <Ingredient
                category={ingredient.category}
                route={ingredient.slug}
                title={ingredient.name}
                image={ingredient.image}
                setHovered={setHovered}
              />
            ))}
          </ul>
          <div className="instructions">{content[language].body}</div>
        </div>
        <div className="tape-section"></div>
      </div>
      <GlobalHoverReveal hovered={hovered} />
    </div>
  );
}
