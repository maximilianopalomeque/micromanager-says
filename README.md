# micromanager-says 🙂

Una página de una sola pantalla inspirada en
[shouldideploy.today](https://shouldideploy.today): fondo durazno fijo, una
frase enorme centrada y, cada vez que hacés clic o apretás la barra espaciadora,
aparece otra frase de micromanagement al azar. El color **nunca** cambia.

> Tu recordatorio pasivo-agresivo de cada día 🙂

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

| Uso                 | Color     |
| ------------------- | --------- |
| Fondo               | `#F5C4B3` |
| Frase               | `#4A1B0C` |
| Hint / toggle       | `#993C1D` |
