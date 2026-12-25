import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque, Inter, Space_Mono } from "next/font/google";
import { portfolioConfig } from "@/config/portfolio";
import { hasPublicImage } from "@/lib/media-slots";
import { ThemeProvider } from "@/components/ThemeProvider";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { CommandPalette } from "@/components/CommandPalette";
import "./globals.css";

const bricolage = Bricolage_Grotesque({
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  variable: "--font-bricolage-grotesque",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-inter",
  display: "swap",
});

const spaceMono = Space_Mono({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-space-mono",
  display: "swap",
});

const THEME_INIT_SCRIPT = `(function(){try{var k="portfolio-samuel-theme";var p=localStorage.getItem(k);var r=p==="light"||p==="dark"?p:(window.matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light");document.documentElement.dataset.theme=r;}catch(e){}})();`;

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#E6E9EE" },
    { media: "(prefers-color-scheme: dark)", color: "#14171D" },
  ],
};

export const metadata: Metadata = {
  metadataBase: new URL(portfolioConfig.siteUrl),
  title: portfolioConfig.seo.title,
  description: portfolioConfig.seo.description,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "pt_BR",
    url: portfolioConfig.siteUrl,
    siteName: `${portfolioConfig.name} · ${portfolioConfig.company}`,
    title: portfolioConfig.seo.title,
    description: portfolioConfig.seo.description,
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: portfolioConfig.seo.title,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: portfolioConfig.seo.title,
    description: portfolioConfig.seo.description,
    images: ["/opengraph-image"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const hasRaccoonEmblem = hasPublicImage("guaxinim-emblema-editorial.png");

  return (
    <html
      lang="pt-BR"
      suppressHydrationWarning
      className={`${bricolage.variable} ${inter.variable} ${spaceMono.variable}`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
      </head>
      <body className="min-h-[100dvh] bg-[var(--bg)] text-[var(--text-primary)] antialiased">
        <ThemeProvider>
          <Header />
          <main>{children}</main>
          <Footer hasRaccoonEmblem={hasRaccoonEmblem} />
          <CommandPalette />
        </ThemeProvider>
      </body>
    </html>
  );
}
