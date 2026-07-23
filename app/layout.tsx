import type { Metadata } from "next";
import "./globals.css";

const publicBasePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

export const metadata: Metadata = {
  title: "ActionAid Mission Intelligence | Streetbeat",
  description:
    "Concept Streetbeat per trasformare segnali, evidenze, rischi e opportunità in decisioni e azioni per ActionAid.",
  icons: {
    icon: `${publicBasePath}/favicon.svg`,
    shortcut: `${publicBasePath}/favicon.svg`,
  },
  openGraph: {
    title: "ActionAid Mission Intelligence | Streetbeat",
    description: "Trasformare ogni segnale in azione. Senza arretrare.",
    images: [`${publicBasePath}/og.png`],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="it">
      <body>{children}</body>
    </html>
  );
}
