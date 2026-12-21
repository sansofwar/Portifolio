import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono, Plus_Jakarta_Sans } from "next/font/google";
import { portfolioConfig } from "@/config/portfolio";
import "./globals.css";

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  variable: "--font-plus-jakarta",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-inter",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(portfolioConfig.siteUrl),
  title: {
    default: portfolioConfig.seo.title,
    template: "%s | Samuel Vitor",
  },
  description: portfolioConfig.seo.description,
  authors: [{ name: portfolioConfig.name, url: portfolioConfig.contact.githubUrl }],
  creator: portfolioConfig.name,
  keywords: [
    "Samuel Vitor",
    "GS Group",
    "Sistemas Sob Medida",
    "Sites de Alta Conversão",
    "Vértice OS",
    "Aura Agenda",
    "Pulso Estoque",
    "Flip OS",
    "Portfólio",
  ],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "pt_BR",
    url: "/",
    siteName: portfolioConfig.name,
    title: portfolioConfig.seo.title,
    description: portfolioConfig.seo.description,
  },
  twitter: {
    card: "summary_large_image",
    title: portfolioConfig.seo.title,
    description: portfolioConfig.seo.description,
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#090A0F" },
    { media: "(prefers-color-scheme: light)", color: "#FAF9F6" },
  ],
};

// dark por padrão; light só entra quando salvo no localStorage
const themeInitScript = `
(function () {
  try {
    var key = "samuel-portfolio-theme";
    var stored = localStorage.getItem(key);
    if (stored === "light") {
      document.documentElement.classList.remove("dark");
    } else {
      document.documentElement.classList.add("dark");
    }
  } catch (e) {
    document.documentElement.classList.add("dark");
  }
})();
`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="pt-BR"
      suppressHydrationWarning
      className={`dark ${plusJakartaSans.variable} ${inter.variable} ${jetbrainsMono.variable}`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body className="min-h-screen antialiased">
        {children}
      </body>
    </html>
  );
}
