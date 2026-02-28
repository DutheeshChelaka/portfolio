import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Dutheesh C. Karunarathne — Software Engineer",
  description:
    "Full-Stack Developer | 3+ years shipping production web apps",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <link
          href="https://fonts.googleapis.com/css2?family=Syne:wght@400;600;700;800&family=Outfit:wght@300;400;500;600&family=DM+Mono:wght@400;500&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}