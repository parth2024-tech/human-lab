import type { Metadata, Viewport } from "next";
import {
  Newsreader,
  Plus_Jakarta_Sans,
  JetBrains_Mono,
} from "next/font/google";
import "./globals.css";
import { LearningProvider } from "@/components/providers/LearningProvider";
import { TopNav } from "@/components/layout/TopNav";

const newsreader = Newsreader({
  subsets: ["latin"],
  variable: "--font-newsreader",
  display: "swap",
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains",
  display: "swap",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export const metadata: Metadata = {
  title: "Human Lab — Neuro-Ergonomic Psychology & Behavior Platform",
  description:
    "Learn human psychology, neuroscience, and mind-body loops through relatable stories, interactive simulations, and lived intuition.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${newsreader.variable} ${plusJakarta.variable} ${jetbrainsMono.variable}`}
      suppressHydrationWarning
    >
      <body className="min-h-screen bg-[var(--bg-canvas)] text-[var(--text-primary)] antialiased">
        <LearningProvider>
          <TopNav />
          <main className="mx-auto max-w-6xl px-3.5 py-5 sm:px-6 sm:py-10">
            {children}
          </main>
        </LearningProvider>
      </body>
    </html>
  );
}
