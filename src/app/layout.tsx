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
  title: "Rayan Silva Lima — Full Stack Developer",
  description:
    "Portfólio de Rayan Silva Lima, Full Stack Developer com 5+ anos de experiência em React, Angular, Next.js, Node.js e TypeScript. Salvador, BA.",
  keywords: [
    "full stack developer",
    "desenvolvedor full stack",
    "react developer",
    "angular developer",
    "nodejs",
    "typescript",
    "next.js",
    "salvador ba",
    "portfolio",
    "SaaS",
  ],
  authors: [{ name: "Rayan Silva Lima" }],
  creator: "Rayan Silva Lima",
  openGraph: {
    type: "website",
    locale: "pt_BR",
    title: "Rayan Silva Lima — Full Stack Developer",
    description:
      "5+ anos desenvolvendo aplicações web, APIs e produtos digitais com React, Angular, Next.js, Node.js e TypeScript.",
    siteName: "Rayan Dev",
  },
  twitter: {
    card: "summary_large_image",
    title: "Rayan Silva Lima — Full Stack Developer",
    description:
      "5+ anos desenvolvendo aplicações web, APIs e produtos digitais com React, Angular, Next.js, Node.js e TypeScript.",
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
