"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { type Lang } from "../phrases";

const STORAGE_KEY = "micromanager-says:lang";
const REPO_URL = "https://github.com/maximilianopalomeque/micromanager-says";
const FALLBACK_ORIGIN = "https://micromanager-says.vercel.app";

type Method = { title: string; body: string; code?: string };
type Endpoint = { method: string; path: string; desc: string; example: string };

type Content = {
  back: string;
  title: string;
  intro: string;
  urlLabel: string;
  copy: string;
  copied: string;
  manualHeading: string;
  methods: Method[];
  noAppNote: string;
  apiHeading: string;
  apiIntro: string;
  endpoints: Endpoint[];
  slashTitle: string;
  slashDesc: string;
  slashSteps: string[];
  slashNote: string;
  footerHome: string;
};

const STRINGS: Record<Lang, Content> = {
  es: {
    back: "← Volver al inicio",
    title: "Integrar a Slack",
    intro:
      "Una vez deployado, este link se mete en Slack de varias formas, de la más simple a la más automática. Y si querés algo programático, hay una API pública.",
    urlLabel: "Tu link",
    copy: "Copiar",
    copied: "¡Copiado!",
    manualHeading: "Sin código",
    methods: [
      {
        title: "1. Pegá el link y dejá que se previsualice",
        body: "Pegá el link en cualquier canal o DM. Slack arma solo el preview con título, descripción y color (gracias a las meta og:title, og:description y theme-color de la página). Cero configuración.",
      },
      {
        title: "2. Bookmark del canal",
        body: "En el canal → menú del nombre del canal → «Add a bookmark» → pegá el link y nombralo «micromanager-says 🙂». Queda fijo arriba para incomodar al equipo con un clic.",
      },
      {
        title: "3. Recordatorio diario con /remind",
        body: "Para el recordatorio pasivo-agresivo de cada día, escribí en cualquier canal:",
        code: '/remind #tu-canal "Daily standup energy 🙂 __URL__" every weekday at 9:00am',
      },
      {
        title: "4. Workflow Builder (programado)",
        body: "Tools → Workflow Builder → Create → «Scheduled date & time» → elegí canal y frecuencia → agregá un paso «Send a message» con un texto como:",
        code: "Buenos días equipo 🙂 ¿Cómo venimos? → __URL__",
      },
    ],
    noAppNote:
      "Para estos métodos no necesitás crear ninguna Slack App ni permisos: alcanza con el link.",
    apiHeading: "API",
    apiIntro:
      "Si querés mostrar las frases en tu propio bot, sitio o slash command, hay dos endpoints públicos (CORS abierto, una frase al azar por request). Parámetro lang=es | en (default es).",
    endpoints: [
      {
        method: "GET",
        path: "/api/phrase?lang=es",
        desc: "Devuelve una frase al azar en JSON.",
        example:
          'curl __URL__/api/phrase?lang=es\n\n{\n  "phrase": "¿Cómo venimos? 🙂",\n  "lang": "es",\n  "url": "__URL__"\n}',
      },
      {
        method: "GET · POST",
        path: "/api/slack?lang=es",
        desc: "Devuelve la frase en formato de respuesta de Slack (response_type: in_channel). Listo para un slash command.",
        example:
          'curl __URL__/api/slack?lang=es\n\n{\n  "response_type": "in_channel",\n  "text": "¿Cómo venimos? 🙂"\n}',
      },
    ],
    slashTitle: "Slash command propio (/micromanager)",
    slashDesc:
      "Para tener un /micromanager en tu workspace que postee una frase al canal:",
    slashSteps: [
      "Creá una app en api.slack.com/apps → «From scratch».",
      "En «Basic Information» → «App Credentials», copiá el Signing Secret.",
      "Cargalo en Vercel como variable SLACK_SIGNING_SECRET (Project → Settings → Environment Variables) y redeployá.",
      "En «Slash Commands» → «Create New Command» → Command: /micromanager · Request URL (abajo).",
      "Instalá la app en tu workspace y probá /micromanager 🙂",
    ],
    slashNote:
      "El POST /api/slack valida la firma de Slack (X-Slack-Signature) con ese secret y rechaza cualquier request que no venga de tu app. Sin el secret configurado, devuelve 503.",
    footerHome: "← micromanager-says 🙂",
  },
  en: {
    back: "← Back to home",
    title: "Add it to Slack",
    intro:
      "Once deployed, this link drops into Slack a bunch of ways, from the simplest to the most automated. And if you want something programmatic, there's a public API.",
    urlLabel: "Your link",
    copy: "Copy",
    copied: "Copied!",
    manualHeading: "No code",
    methods: [
      {
        title: "1. Paste the link and let it unfurl",
        body: "Paste the link in any channel or DM. Slack builds the preview on its own with title, description and color (thanks to the page's og:title, og:description and theme-color meta tags). Zero setup.",
      },
      {
        title: "2. Channel bookmark",
        body: "In the channel → channel name menu → “Add a bookmark” → paste the link and name it “micromanager-says 🙂”. It stays pinned up top to nag the team in one click.",
      },
      {
        title: "3. Daily reminder with /remind",
        body: "For the daily passive-aggressive reminder, type this in any channel:",
        code: '/remind #your-channel "Daily standup energy 🙂 __URL__" every weekday at 9:00am',
      },
      {
        title: "4. Workflow Builder (scheduled)",
        body: "Tools → Workflow Builder → Create → “Scheduled date & time” → pick a channel and cadence → add a “Send a message” step with text like:",
        code: "Morning team 🙂 How's it going? → __URL__",
      },
    ],
    noAppNote:
      "For these methods you don't need to create any Slack App or permissions: the link is enough.",
    apiHeading: "API",
    apiIntro:
      "Want to show the phrases in your own bot, site or slash command? There are two public endpoints (open CORS, one random phrase per request). Param lang=es | en (default es).",
    endpoints: [
      {
        method: "GET",
        path: "/api/phrase?lang=en",
        desc: "Returns a random phrase as JSON.",
        example:
          'curl __URL__/api/phrase?lang=en\n\n{\n  "phrase": "How\'s it going? 🙂",\n  "lang": "en",\n  "url": "__URL__"\n}',
      },
      {
        method: "GET · POST",
        path: "/api/slack?lang=en",
        desc: "Returns the phrase as a Slack response payload (response_type: in_channel). Ready for a slash command.",
        example:
          'curl __URL__/api/slack?lang=en\n\n{\n  "response_type": "in_channel",\n  "text": "How\'s it going? 🙂"\n}',
      },
    ],
    slashTitle: "Your own slash command (/micromanager)",
    slashDesc:
      "To get a /micromanager in your workspace that posts a phrase to the channel:",
    slashSteps: [
      "Create an app at api.slack.com/apps → “From scratch”.",
      "In “Basic Information” → “App Credentials”, copy the Signing Secret.",
      "Add it to Vercel as the SLACK_SIGNING_SECRET variable (Project → Settings → Environment Variables) and redeploy.",
      "In “Slash Commands” → “Create New Command” → Command: /micromanager · Request URL (below).",
      "Install the app in your workspace and try /micromanager 🙂",
    ],
    slashNote:
      "POST /api/slack verifies Slack's signature (X-Slack-Signature) with that secret and rejects any request that isn't from your app. Without the secret configured, it returns 503.",
    footerHome: "← micromanager-says 🙂",
  },
};

function CopyButton({
  text,
  copy,
  copied,
  className,
}: {
  text: string;
  copy: string;
  copied: string;
  className?: string;
}) {
  const [done, setDone] = useState(false);
  const onCopy = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(text);
      setDone(true);
      window.setTimeout(() => setDone(false), 1500);
    } catch {
      /* clipboard unavailable */
    }
  }, [text]);
  return (
    <button
      type="button"
      className={className ? `copy-btn ${className}` : "copy-btn"}
      onClick={onCopy}
    >
      {done ? copied : copy}
    </button>
  );
}

export default function SlackPage() {
  const [lang, setLang] = useState<Lang>("es");
  const [origin, setOrigin] = useState(FALLBACK_ORIGIN);

  useEffect(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored === "es" || stored === "en") setLang(stored);
    } catch {
      /* keep default */
    }
    setOrigin(window.location.origin);
  }, []);

  const selectLang = useCallback((l: Lang) => {
    setLang(l);
    try {
      localStorage.setItem(STORAGE_KEY, l);
    } catch {
      /* ignore */
    }
  }, []);

  const s = STRINGS[lang];
  const withUrl = (text: string) => text.split("__URL__").join(origin);

  return (
    <main className="doc">
      <div className="toggle doc-toggle" role="group" aria-label="Idioma / Language">
        <button
          type="button"
          className={lang === "es" ? "toggle-btn active" : "toggle-btn"}
          aria-pressed={lang === "es"}
          onClick={() => selectLang("es")}
        >
          ES
        </button>
        <button
          type="button"
          className={lang === "en" ? "toggle-btn active" : "toggle-btn"}
          aria-pressed={lang === "en"}
          onClick={() => selectLang("en")}
        >
          EN
        </button>
      </div>

      <div className="doc-inner">
        <Link href="/" className="doc-back">
          {s.back}
        </Link>

        <h1 className="doc-title">{s.title} 🙂</h1>
        <p className="doc-intro">{s.intro}</p>

        <div className="url-box">
          <span className="url-label">{s.urlLabel}</span>
          <code className="url-code">{origin}</code>
          <CopyButton text={origin} copy={s.copy} copied={s.copied} />
        </div>

        <h2 className="doc-section">{s.manualHeading}</h2>
        {s.methods.map((m) => (
          <section key={m.title} className="method">
            <h3 className="method-title">{m.title}</h3>
            <p className="method-body">{m.body}</p>
            {m.code ? (
              <div className="code-box">
                <pre className="code-pre">
                  <code>{withUrl(m.code)}</code>
                </pre>
                <CopyButton
                  text={withUrl(m.code)}
                  copy={s.copy}
                  copied={s.copied}
                  className="copy-on-code"
                />
              </div>
            ) : null}
          </section>
        ))}

        <p className="doc-note">💡 {s.noAppNote}</p>

        <h2 className="doc-section">{s.apiHeading}</h2>
        <p className="doc-intro">{s.apiIntro}</p>
        {s.endpoints.map((e) => (
          <section key={e.path} className="method">
            <h3 className="method-title">
              <span className="badge">{e.method}</span>
              <code className="endpoint-path">{e.path}</code>
            </h3>
            <p className="method-body">{e.desc}</p>
            <div className="code-box">
              <pre className="code-pre">
                <code>{withUrl(e.example)}</code>
              </pre>
              <CopyButton
                text={withUrl(e.example.split("\n\n")[0])}
                copy={s.copy}
                copied={s.copied}
                className="copy-on-code"
              />
            </div>
          </section>
        ))}

        <section className="method">
          <h3 className="method-title">{s.slashTitle}</h3>
          <p className="method-body">{s.slashDesc}</p>
          <ol className="steps">
            {s.slashSteps.map((step) => (
              <li key={step}>{withUrl(step)}</li>
            ))}
          </ol>
          <div className="code-box">
            <pre className="code-pre">
              <code>{withUrl("__URL__/api/slack")}</code>
            </pre>
            <CopyButton
              text={withUrl("__URL__/api/slack")}
              copy={s.copy}
              copied={s.copied}
              className="copy-on-code"
            />
          </div>
          <p className="doc-note">🔒 {s.slashNote}</p>
        </section>

        <footer className="doc-footer">
          <Link href="/">{s.footerHome}</Link>
          <span className="sep">·</span>
          <a href={REPO_URL} target="_blank" rel="noreferrer">
            GitHub
          </a>
        </footer>
      </div>
    </main>
  );
}
