import { useEffect, useState } from "react";
import ArtworkPage from "./components/ArtworkPage";
import ContactPage from "./components/ContactPage";
import HomePage from "./components/HomePage";
import InstagramIcon from "./components/InstagramIcon";
import SiteNavigation, { type PageId } from "./components/SiteNavigation";
import SummerCampPage from "./components/SummerCampPage";
import TraditionalArtsPage from "./components/TraditionalArtsPage";

function getPageFromHash(): PageId {
  const page = window.location.hash.slice(1);
  const aliases: Record<string, PageId> = {
    "summer-camps": "summer-camp",
    "mehandi-makeup": "traditional-arts",
    contact: "say-hello",
  };
  if (page in aliases) return aliases[page];

  const pages: PageId[] = [
    "home",
    "summer-camp",
    "artwork",
    "traditional-arts",
    "say-hello",
  ];
  return pages.find((candidate) => candidate === page) ?? "home";
}

export default function App() {
  const [page, setPage] = useState<PageId>(getPageFromHash);
  const [plumTheme, setPlumTheme] = useState(false);

  useEffect(() => {
    const syncPage = () => setPage(getPageFromHash());
    window.addEventListener("hashchange", syncPage);
    return () => window.removeEventListener("hashchange", syncPage);
  }, []);

  return (
    <div className={`site-shell page-${page}${plumTheme ? " theme-plum" : ""}`}>
      <button
        className="theme-switcher"
        type="button"
        aria-label={`Switch to ${plumTheme ? "charcoal" : "plum"} theme`}
        title={`Switch to ${plumTheme ? "charcoal" : "plum"} theme`}
        onClick={() => setPlumTheme((currentTheme) => !currentTheme)}
      >
        <svg
          className="theme-switcher-icon"
          viewBox="0 0 24 24"
          aria-hidden="true"
        >
          <path
            d="M12 3a9 9 0 1 0 0 18V3Z"
            fill="currentColor"
          />
          <circle
            cx="12"
            cy="12"
            r="9"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          />
        </svg>
      </button>

      <a
        className="instagram-link"
        href="https://www.instagram.com/miii_art_gallery__/"
        target="_blank"
        rel="noreferrer"
        aria-label="Visit Instagram"
      >
        <InstagramIcon />
      </a>

      <main id="main-content">
        {page === "home" && <HomePage />}
        {page === "summer-camp" && <SummerCampPage />}
        {page === "artwork" && <ArtworkPage />}
        {page === "traditional-arts" && <TraditionalArtsPage />}
        {page === "say-hello" && <ContactPage />}
      </main>

      <SiteNavigation activePage={page} />
    </div>
  );
}
