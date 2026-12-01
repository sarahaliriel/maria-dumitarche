import localFont from "next/font/local";
import type { Metadata } from "next";
import { Header } from "../components/navigation";
import { Footer } from "../components/editorial";
import { siteUrl } from "../content/site";
import "./globals.css";

const inter = localFont({
  src: "./fonts/inter.woff2",
  variable: "--font-inter",
  weight: "100 900",
  display: "swap",
});
const schibsted = localFont({
  src: "./fonts/schibsted.woff2",
  variable: "--font-schibsted",
  weight: "400 900",
  display: "swap",
});
const caveat = localFont({
  src: "./fonts/caveat.woff2",
  variable: "--font-caveat",
  weight: "400 700",
  display: "swap",
  preload: false,
});

export const metadata: Metadata = {
  title: {
    default: "GT Projeto × Maria Dumitrache",
    template: "%s | GT Projeto",
  },
  description:
    "Desde 2014, conectando fé, conhecimento e oportunidades. Conheça Maria Dumitrache e as iniciativas do GT Projeto.",
  metadataBase: siteUrl ? new URL(siteUrl) : undefined,
  openGraph: { type: "website", locale: "pt_BR", siteName: "GT Projeto" },
  twitter: { card: "summary_large_image" },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="pt-BR"
      className={[inter.variable, schibsted.variable, caveat.variable].join(
        " ",
      )}
    >
      <body>
        <a className="skip" href="#principal">
          Ir para o conteúdo
        </a>
        <Header />
        <main id="principal">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
