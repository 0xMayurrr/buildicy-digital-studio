import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";

const THEME_CACHE_KEY = "buildicy_christmas_mode_v1";

type ChristmasModeContextValue = {
  christmasMode: boolean;
  isLoaded: boolean;
  setChristmasModeLocal: (enabled: boolean) => void;
};

const ChristmasModeContext = createContext<ChristmasModeContextValue>({
  christmasMode: true,
  isLoaded: false,
  setChristmasModeLocal: () => {},
});

function applyFavicon(christmasMode: boolean) {
  if (typeof document === "undefined") return;
  const svgHref = christmasMode
    ? "/favicon-christmas.svg"
    : "/favicon-normal.svg";
  const svgLink = document.querySelector<HTMLLinkElement>(
    'link[rel="icon"][type="image/svg+xml"]',
  );
  if (svgLink) {
    svgLink.href = svgHref;
  }

  const pngLink = document.querySelector<HTMLLinkElement>(
    'link[rel="icon"][type="image/png"]',
  );
  if (pngLink) {
    pngLink.href = christmasMode ? "/favicon.png" : "/images/logo-normal.webp";
  }

  const appleLink = document.querySelector<HTMLLinkElement>(
    'link[rel="apple-touch-icon"]',
  );
  if (appleLink) {
    appleLink.href = christmasMode
      ? "/apple-touch-icon.png"
      : "/images/logo-normal.webp";
  }
}

export function ChristmasModeProvider({ children }: { children: ReactNode }) {
  const [christmasMode, setChristmasMode] = useState<boolean>(true);
  const [isLoaded, setIsLoaded] = useState<boolean>(false);

  const setChristmasModeLocal = useCallback((enabled: boolean) => {
    setChristmasMode(enabled);
    applyFavicon(enabled);
    try {
      window.localStorage.setItem(THEME_CACHE_KEY, enabled ? "1" : "0");
    } catch {
      // ignore storage errors
    }
  }, []);

  useEffect(() => {
    try {
      const cached = window.localStorage.getItem(THEME_CACHE_KEY);
      if (cached === "0") {
        setChristmasMode(false);
        applyFavicon(false);
      } else if (cached === "1") {
        setChristmasMode(true);
        applyFavicon(true);
      }
    } catch {
      // ignore storage errors
    }

    let cancelled = false;
    fetch("/api/theme", { cache: "no-store" })
      .then((res) => (res.ok ? res.json() : null))
      .then((data: { christmasMode?: boolean } | null) => {
        if (cancelled || typeof data?.christmasMode !== "boolean") return;
        setChristmasModeLocal(data.christmasMode);
      })
      .catch(() => {
        // Keep current cached/default value if request fails.
      })
      .finally(() => {
        if (!cancelled) setIsLoaded(true);
      });

    return () => {
      cancelled = true;
    };
  }, [setChristmasModeLocal]);

  return (
    <ChristmasModeContext.Provider
      value={{ christmasMode, isLoaded, setChristmasModeLocal }}
    >
      {children}
    </ChristmasModeContext.Provider>
  );
}

export function useChristmasMode() {
  return useContext(ChristmasModeContext);
}
