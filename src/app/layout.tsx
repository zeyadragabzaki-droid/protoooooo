import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Zeyad Ragab Zaki — Mobile Application Developer",
  description:
    "High-end portfolio of Zeyad Ragab Zaki, a passionate Mobile Application Developer specializing in Android Native (Kotlin, Jetpack Compose) and Flutter cross-platform development.",
  keywords: [
    "Zeyad Ragab Zaki",
    "Mobile Developer",
    "Flutter Developer",
    "Android Developer",
    "Kotlin",
    "Jetpack Compose",
    "Portfolio",
    "Egypt",
  ],
  authors: [{ name: "Zeyad Ragab Zaki" }],
  openGraph: {
    title: "Zeyad Ragab Zaki — Mobile Application Developer",
    description:
      "Passionate Mobile Application Developer specializing in Android Native and Flutter.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark scroll-smooth">
      <body
        className={`${inter.variable} ${jetbrainsMono.variable} font-sans antialiased noise-bg`}
      >
        {children}
      </body>
    </html>
  );
}
