# micromanager-says 🙂

> Tu recordatorio pasivo-agresivo de cada día 🙂
>
> 🔗 **En vivo:** https://micromanager-says.vercel.app

## 📣 Integralo en Slack (con el link de Vercel)

Una vez deployado, el link `https://micromanager-says.vercel.app` se puede meter
en Slack de varias formas, de la más simple a la más automática:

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

### 5. Slash command propio (avanzado, opcional)

Si querés un `/micromanager` que abra la página, creá un
[Slack App](https://api.slack.com/apps) → **Slash Commands** → New Command:

- **Command:** `/micromanager`
- **Request URL:** un endpoint tuyo que responda con el link (o usá un redirect)
- **Short Description:** `Pregunta cómo venimos 🙂`

> 💡 Como la página es 100% estática, para los métodos 1–4 **no necesitás crear
> ninguna Slack App ni permisos**: alcanza con el link de Vercel.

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
- 100% estático / cliente. Sin backend ni base de datos.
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
