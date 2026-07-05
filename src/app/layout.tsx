import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Ahmed Mohamed Megahed | Portfolio",
  description: "Front-End Web Developer Portfolio",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark scroll-smooth">
      <head>
        <link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:opsz,wght,FILL,GRAD@20..48,100..700,0..1,-50..200" rel="stylesheet" />
      </head>
      <body className="bg-[#0B0B0B] text-on-surface font-body-base antialiased selection:bg-primary/30 selection:text-primary-fixed overflow-x-hidden">
        {children}
      </body>
    </html>
  );
}
