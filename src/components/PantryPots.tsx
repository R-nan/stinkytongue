import "./PantryPots.css";
import Pot1, { Pot2, Pot3 } from "./Pots";
import farmImage from "@/assets/images/events/day-on-a-farm/image1.jpeg";

type PantryType = "ferment" | "clay";
type Props = {
  pantryType: PantryType;
  image: string;
};

export default function PantryPots({ pantryType, image }: Props) {
  return (
    <div>
      {pantryType === "ferment" && (
        <div className={`pantry-pots ${pantryType}`}>
          <Pot1 image={farmImage} />
          <Pot2 image={farmImage} />
          <Pot3 image={farmImage} />
        </div>
      )}

      {pantryType === "clay" && (
        <div className={`pantry-pots ${pantryType}`}>
          <Pot1 image={farmImage} />
          <Pot2 image={farmImage} />
          <Pot3 image={farmImage} />
        </div>
      )}
    </div>
  );
}
