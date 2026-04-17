import type { Metadata } from "next";
import { Bebas_Neue, Fira_Code, Roboto_Condensed } from "next/font/google";
import "./globals.css";

const bebasNeue = Bebas_Neue({
  variable: "--font-heading",
  weight: "400",
  subsets: ["latin", "cyrillic"]
});

const robotoCondensed = Roboto_Condensed({
  variable: "--font-body",
  subsets: ["latin", "cyrillic"]
});

const firaCode = Fira_Code({
  variable: "--font-mono",
  subsets: ["latin", "cyrillic"]
});

export const metadata: Metadata = {
  title: "Айда Экстрим-парк",
  description:
    "Экстрим-парк Айда — технологичный центр уличной культуры Нижнекамска."
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ru">
      <body
        className={`${bebasNeue.variable} ${robotoCondensed.variable} ${firaCode.variable}`}
      >
        {children}
      </body>
    </html>
  );
}
