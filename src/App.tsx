import { Fragment, useEffect, useState } from "react";
import { Outlet, ScrollRestoration } from "react-router-dom";
import LanguageToggle from "@/components/LanguageToggle";
import Snail from "./components/Snail";
import Footer from "./components/Footer";

export default function App() {
  const [language, setLanguage] = useState<"en" | "nl">("en");
  const [ready, setReady] = useState(false);

  useEffect(() => {
    setReady(true);
  }, []);
  return (
    <Fragment>
      <div className={`app ${ready ? "ready" : ""}`}>
        <Snail />
        <Outlet context={{ language }} />
        <Footer />
        {/* <LanguageToggle language={language} onChange={setLanguage} /> */}

        <ScrollRestoration />
        {/* <ScrollRestoration
  getKey={(location) => {
    const path = location.pathname;

    const disable =
      path === "/" ||
      path === "/archives" ||
      path === "/events";

    return disable ? null : location.key;
  }}
/> */}
      </div>
    </Fragment>
  );
}
