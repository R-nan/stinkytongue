import { ComponentType } from "react";
import { Link } from "react-router-dom";
import { PotProps } from "./Pots";
import "./PotLink.css";

type Props = {
  potType: ComponentType<PotProps>;
  image: string;
  link: string;
  title: string;
};
export default function PotLink({ potType: Pot, image, link, title }: Props) {
  return (
    <div className="pot-link">
      <Link to={link} className="pot-link-content">
        <div className="pot-image">
          <Pot image={image} />
        </div>
        <div className="title">{title}</div>
      </Link>
    </div>
  );
}
