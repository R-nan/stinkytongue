import { Fragment, useState } from "react";
import { Outlet, ScrollRestoration } from "react-router-dom";
import LanguageToggle from "@/components/LanguageToggle";
import Snail from "./components/Snail";
import Footer from "./components/Footer";

export default function App() {
  const [language, setLanguage] = useState<"en" | "nl">("en");

  return (
    <Fragment>
      <Snail />
      <Outlet context={{ language }} />
      <Footer />
      <LanguageToggle language={language} onChange={setLanguage} />

      <ScrollRestoration />
    </Fragment>
  );
}
