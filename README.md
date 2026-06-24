# micromanager-says 🙂

> Tu recordatorio pasivo-agresivo de cada día 🙂
>
> 🔗 **En vivo:** https://micromanager-says.vercel.app

## 📣 Integralo en Slack (con el link de Vercel)

Una vez deployado, el link `https://micromanager-says.vercel.app` se puede meter
en Slack de varias formas, de la más simple a la más automática:

> 📖 **Guía interactiva (ES/EN) dentro de la app:**
> **https://micromanager-says.vercel.app/slack** — también accesible desde el
> link "¿Cómo integrarlo a Slack? →" abajo en la pantalla principal.

### 1. Pegá el link y dejá que se previsualice (lo más rápido)

Pegá `https://micromanager-says.vercel.app` en cualquier canal o DM. Slack arma
solo el _preview_ con título, descripción y color (gracias a las meta `og:title`,
`og:description` y `theme-color` que ya trae la página). Cero configuración.

### 2. Bookmark del canal (acceso de 1 clic)

En el canal → menú del nombre del canal → **Add a bookmark** → pegá el link y
ponele de nombre `micromanager-says 🙂`. Queda fijo arriba para abrirlo cuando
necesites incomodar al equipo.

### 3. Recordatorio diario con `/remind` (el uso canónico)

Para el recordatorio pasivo-agresivo de cada día, en cualquier canal escribí:

```
/remind #tu-canal "Daily standup energy 🙂 https://micromanager-says.vercel.app" every weekday at 9:00am
```

Slack va a postear el mensaje con el link (que se previsualiza solo) todos los
días hábiles a las 9. Cambiá el canal, el horario y la frecuencia a gusto.

### 4. Workflow Builder (scheduled, sin escribir código)

**Tools → Workflow Builder → Create → Scheduled date & time** → elegí canal y
frecuencia → agregá un paso **Send a message** con un texto tipo:

```
Buenos días equipo 🙂 ¿Cómo venimos? → https://micromanager-says.vercel.app
```

Publicá el workflow y listo: la joda se manda sola.

### 5. Slash command propio (`/micromanager`)

Para tener un `/micromanager` que postee una frase al canal, creá un
[Slack App](https://api.slack.com/apps) → **Slash Commands** → New Command:

- **Command:** `/micromanager`
- **Request URL:** `https://micromanager-says.vercel.app/api/slack`
- **Short Description:** `Pregunta cómo venimos 🙂`

El endpoint ya responde en el formato que Slack espera
(`response_type: in_channel`). Pasale `es` o `en` como argumento
(`/micromanager en`) para elegir idioma.

> 💡 Para los métodos 1–4 **no necesitás crear ninguna Slack App ni permisos**:
> alcanza con el link de Vercel.

---

## 🔌 API

La página suma dos _Route Handlers_ públicos (CORS abierto, una frase al azar por
request). Parámetro `lang=es | en` (default `es`).

### `GET /api/phrase`

```bash
curl "https://micromanager-says.vercel.app/api/phrase?lang=es"
```

```json
{
  "phrase": "¿Cómo venimos? 🙂",
  "lang": "es",
  "url": "https://micromanager-says.vercel.app"
}
```

### `GET` · `POST /api/slack`

Respuesta lista para un slash command de Slack:

```bash
curl "https://micromanager-says.vercel.app/api/slack?lang=es"
```

```json
{
  "response_type": "in_channel",
  "text": "¿Cómo venimos? 🙂"
}
```

En `POST` (lo que manda Slack) toma el idioma del campo `text` del comando.

---

## ¿Qué es esto?

Una página de una sola pantalla inspirada en
[shouldideploy.today](https://shouldideploy.today): fondo durazno fijo, una
frase enorme centrada y, cada vez que hacés clic o apretás la barra espaciadora,
aparece otra frase de micromanagement al azar. El color **nunca** cambia.

## Características

- **ES / EN** con toggle arriba a la derecha (se recuerda en `localStorage`).
- Clic en cualquier lado o barra espaciadora → frase nueva al azar (sin repetir
  la anterior dos veces seguidas).
- Pantalla principal estática + página `/slack` con la guía de integración.
- Mini-API (`/api/phrase`, `/api/slack`) para usar las frases desde cualquier lado.
- Responsive y accesible (`tabindex`, `aria-label`, `aria-live`).

## Stack

- [Next.js](https://nextjs.org) (App Router) + TypeScript
- CSS plano

## Desarrollo

```bash
npm install
npm run dev
# http://localhost:3000
```

## Build

```bash
npm run build
```

## Paleta

| Uso           | Color     |
| ------------- | --------- |
| Fondo         | `#F5C4B3` |
| Frase         | `#4A1B0C` |
| Hint / toggle | `#993C1D` |
