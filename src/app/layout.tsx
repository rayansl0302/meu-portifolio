import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Rayan Silva Lima — Desenvolvedor Front-End",
  description:
    "Portfólio de Rayan Silva Lima, desenvolvedor front-end com 5+ anos de experiência em Angular, React, Next.js, TypeScript e Vue.js. Salvador, BA.",
  keywords: [
    "desenvolvedor front-end",
    "angular developer",
    "react developer",
    "typescript",
    "next.js",
    "vue.js",
    "salvador ba",
    "portfolio",
    "SaaS",
  ],
  authors: [{ name: "Rayan Silva Lima" }],
  creator: "Rayan Silva Lima",
  openGraph: {
    type: "website",
    locale: "pt_BR",
    title: "Rayan Silva Lima — Desenvolvedor Front-End",
    description:
      "5+ anos desenvolvendo aplicações web com Angular, React, TypeScript e Next.js.",
    siteName: "Rayan Dev",
  },
  twitter: {
    card: "summary_large_image",
    title: "Rayan Silva Lima — Desenvolvedor Front-End",
    description:
      "5+ anos desenvolvendo aplicações web com Angular, React, TypeScript e Next.js.",
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#05081a",
  colorScheme: "dark",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="pt-BR"
      className={`${inter.variable} ${jetbrainsMono.variable}`}
      suppressHydrationWarning
    >
      <body className="font-sans">{children}</body>
    </html>
  );
}
