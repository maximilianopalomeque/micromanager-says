import type { Metadata, Viewport } from "next";
import "./globals.css";

const description = "Tu recordatorio pasivo-agresivo de cada día 🙂";

export const metadata: Metadata = {
  title: "micromanager-says",
  description,
  openGraph: {
    title: "micromanager-says",
    description,
    type: "website",
  },
  twitter: {
    card: "summary",
    title: "micromanager-says",
    description,
  },
};

export const viewport: Viewport = {
  themeColor: "#F5C4B3",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es">
      <body>{children}</body>
    </html>
  );
}
