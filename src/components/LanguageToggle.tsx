import "./LanguageToggle.css";

type Language = "en" | "nl";

type Props = {
  language: Language;
  onChange: (language: Language) => void;
};

export default function LanguageToggle({ language, onChange }: Props) {
  return (
    <div className="language-toggle">
      <button
        className={language === "en" ? "selected" : ""}
        onClick={() => onChange("en")}
      >
        EN
      </button>

      <button
        className={language === "nl" ? "selected" : ""}
        onClick={() => onChange("nl")}
      >
        NL
      </button>
    </div>
  );
}
