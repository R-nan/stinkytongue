type Props = {
  className?: string;
};

export default function WobblyLine1({ className }: Props) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 50 800 100"
      fill="none"
      className={"wobbly-line " + className}
    >
      <path
        d="
      M 40 100
      C 100 100, 160 115, 240 100
      S 360 85, 440 100
      S 560 115, 640 100
      S 720 100, 760 100
    "
        stroke="black"
        stroke-width="40"
        stroke-linecap="round"
        stroke-linejoin="round"
      />
    </svg>
  );
}

export function WobblyLine2({ className }: Props) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 50 800 100"
      fill="none"
      className={"wobbly-line " + className}
    >
      <path
        d="
            M 40 100
            C 100 110, 160 125, 240 110
            S 360 145, 440 120
            S 560 115, 640 120
            S 720 100, 760 100
          "
        stroke="black"
        stroke-width="40"
        stroke-linecap="round"
        stroke-linejoin="round"
      />
    </svg>
  );
}

export function WobblyLine3({ className }: Props) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 50 800 100"
      fill="none"
      className={"wobbly-line " + className}
    >
      <path
        d="
            M 40 100
            C 100 100, 160 100, 240 110
            S 360 105, 440 120
            S 560 95, 640 95
            S 720 80, 760 100
          "
        stroke="black"
        stroke-width="40"
        stroke-linecap="round"
        stroke-linejoin="round"
      />
    </svg>
  );
}
