import { Link } from "react-router-dom";
import "./Ingredient.css";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export type HoverData = {
  name: string;
  image: string;
  x: number;
  y: number;
};

type Props = {
  route: string;
  title: string;
  category: string;
  image: string;
  setHovered: React.Dispatch<React.SetStateAction<HoverData | null>>;
};

export default function HoverIngredient({
  route,
  title,
  category,
  image,
  setHovered,
}: Props) {
  const handleMove = (e: React.MouseEvent<HTMLLIElement>) => {
    setHovered({
      name: title,
      image,
      x: e.clientX + 30,
      y: e.clientY + 30,
    });
  };

  return (
    <li
      className="hover-ingredient"
      onMouseEnter={handleMove}
      onMouseMove={handleMove}
      onMouseLeave={() => setHovered(null)}
    >
      <Link
        to={"/research-and-recipes/" + category + "/" + route}
        className="ingredient-link"
      >
        {category.toUpperCase() + " " + title}
      </Link>
    </li>
  );
}
