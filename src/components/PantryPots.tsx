import { Link } from "react-router-dom";
import "./PantryPots.css";
import Pot1, { Pot2, Pot3 } from "./Pots";
import kohlrabiKkakdugiImage from "@/assets/images/pantry/ferment/kohlrabi-kkakdugi/list-image.jpg";
import kohlrabiKimchiImage from "@/assets/images/pantry/ferment/kohlrabi-mul-kimchi/list-image.jpg";
import wildClayImage from "@/assets/images/pantry/clay/wild-clay/list-image.jpg";

import PotLink from "./PotLink";

type PantryType = "ferment" | "clay";
type Props = {
  pantryType: PantryType;
};

export default function PantryPots({ pantryType }: Props) {
  return (
    <div>
      {pantryType === "ferment" && (
        <div className={`pantry-pots ${pantryType}`}>
          <PotLink
            potType={Pot1}
            image={kohlrabiKkakdugiImage}
            title="KOHLRABI KKAKDUGI 깍두기"
            link="/pantry/kohlrabi-kkakdugi"
          />
          <PotLink
            potType={Pot2}
            image={kohlrabiKimchiImage}
            title="KOHLRABI MUL-KIMCHI 물김치"
            link="/pantry/kohlrabi-mul-kimchi"
          />
        </div>
      )}

      {pantryType === "clay" && (
        <div className={`pantry-pots ${pantryType}`}>
          <PotLink
            potType={Pot2}
            image={wildClayImage}
            title="WILD CLAY"
            link="/pantry/wild-clay"
          />
        </div>
      )}
    </div>
  );
}
