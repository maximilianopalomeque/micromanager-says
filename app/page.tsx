"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { phrases, type Lang } from "./phrases";

const STORAGE_KEY = "micromanager-says:lang";

const hints: Record<Lang, string> = {
  es: "Hacé clic o apretá espacio",
  en: "Click or press space",
};

const slackCta: Record<Lang, string> = {
  es: "¿Cómo integrarlo a Slack? →",
  en: "How to add it to Slack? →",
};

const ariaLabels: Record<Lang, string> = {
  es: "Pantalla principal. Hacé clic o apretá la barra espaciadora para ver otra frase de micromanagement.",
  en: "Main screen. Click or press the space bar to see another micromanagement phrase.",
};

function pickNextIndex(length: number, exclude: number): number {
  if (length <= 1) return 0;
  let next = exclude;
  while (next === exclude) {
    next = Math.floor(Math.random() * length);
  }
  return next;
}

export default function Home() {
  const [lang, setLang] = useState<Lang>("es");
  const [index, setIndex] = useState(0);
  const screenRef = useRef<HTMLElement>(null);

  // On mount: restore the saved language and show a random phrase.
  useEffect(() => {
    let initialLang: Lang = "es";
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored === "es" || stored === "en") initialLang = stored;
    } catch {
      /* localStorage unavailable: keep the default */
    }
    setLang(initialLang);
    setIndex(pickNextIndex(phrases[initialLang].length, -1));
  }, []);

  const nextPhrase = useCallback(() => {
    setIndex((prev) => pickNextIndex(phrases[lang].length, prev));
  }, [lang]);

  // The space bar shows a new phrase, unless a button currently has focus.
  useEffect(() => {
    function onKeyDown(e: KeyboardEvent) {
      if (e.code === "Space" || e.key === " ") {
        if (document.activeElement instanceof HTMLButtonElement) return;
        e.preventDefault();
        nextPhrase();
      }
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [nextPhrase]);

  const selectLang = useCallback((newLang: Lang) => {
    setLang(newLang);
    try {
      localStorage.setItem(STORAGE_KEY, newLang);
    } catch {
      /* ignore persistence errors */
    }
  }, []);

  const onToggleClick = (
    e: React.MouseEvent<HTMLButtonElement>,
    newLang: Lang,
  ) => {
    // Toggling the language must not trigger a new phrase.
    e.stopPropagation();
    selectLang(newLang);
    // Return focus to the screen so the space bar keeps working.
    e.currentTarget.blur();
    screenRef.current?.focus();
  };

  return (
    <main
      ref={screenRef}
      className="screen"
      tabIndex={0}
      aria-label={ariaLabels[lang]}
      onClick={nextPhrase}
    >
      <div className="toggle" role="group" aria-label="Idioma / Language">
        <button
          type="button"
          className={lang === "es" ? "toggle-btn active" : "toggle-btn"}
          aria-pressed={lang === "es"}
          onClick={(e) => onToggleClick(e, "es")}
        >
          ES
        </button>
        <button
          type="button"
          className={lang === "en" ? "toggle-btn active" : "toggle-btn"}
          aria-pressed={lang === "en"}
          onClick={(e) => onToggleClick(e, "en")}
        >
          EN
        </button>
      </div>

      <p className="phrase" aria-live="polite">
        {phrases[lang][index]}
      </p>

      <div className="bottom">
        <p className="hint">{hints[lang]}</p>
        <nav className="footer" onClick={(e) => e.stopPropagation()}>
          <Link className="footer-link" href="/slack">
            {slackCta[lang]}
          </Link>
        </nav>
      </div>
    </main>
  );
}
