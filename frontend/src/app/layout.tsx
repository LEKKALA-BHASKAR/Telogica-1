import type { Metadata, Viewport } from "next";
import { Inter, Fredoka } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Providers } from "@/components/Providers";
import { OrganizationSchema, WebSiteSchema } from "@/components/Seo";
import { site } from "@/lib/site";
import { getBranding, getContent, getNavigation, getUiCopy } from "@/content/server";
import { UiCopyProvider } from "@/content/ui";
import { homeGroup } from "@/content/groups/home";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
const fredoka = Fredoka({
  subsets: ["latin"],
  variable: "--font-fredoka",
  display: "swap",
  weight: ["500", "600", "700"],
});

/** Site-wide defaults; the title and description are the home page's search listing. */
const baseMetadata = (homeSeo: { title: string; description: string }): Metadata => ({
  metadataBase: new URL(site.url),
  title: {
    default: homeSeo.title,
    template: `%s · ${site.shortName}`,
  },
  description: homeSeo.description,
  keywords: [
    "Telogica",
    "telecom test equipment",
    "test and measuring equipment",
    "OTDR",
    "fusion splicer",
    "cable fault locator",
    "cable route locator",
    "spectrum analyzer",
    "RF power amplifier",
    "railway OFC test equipment",
    "defence RF",
    "electronics manufacturing services",
    "Hyderabad",
  ],
  // Home is the canonical root; inner pages override this via pageMetadata().
  alternates: { canonical: site.url },
  openGraph: {
    type: "website",
    title: homeSeo.title,
    description: homeSeo.description,
    url: site.url,
    siteName: site.name,
    locale: "en_IN",
  },
  twitter: {
    card: "summary_large_image",
    title: homeSeo.title,
    description: homeSeo.description,
  },
  // Explicit crawl policy. `max-image-preview:large` is what lets Google show
  // the full-size product/OG image in results rather than a thumbnail.
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  applicationName: site.shortName,
  authors: [{ name: site.name, url: site.url }],
  creator: site.name,
  publisher: site.name,
  category: "technology",
  formatDetection: { telephone: true, address: true, email: true },
  manifest: "/manifest.webmanifest",
});

/** Icons come from Admin → Content → Logo & browser icon. */
export async function generateMetadata(): Promise<Metadata> {
  const [{ favicon, logo }, home] = await Promise.all([getBranding(), getContent(homeGroup)]);
  return {
    ...baseMetadata(home.seo),
    icons: { icon: favicon, shortcut: favicon, apple: logo },
  };
}

export const viewport: Viewport = {
  themeColor: "#05070a",
  colorScheme: "dark",
  width: "device-width",
  initialScale: 1,
};

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  // Header is a client component, so the admin-managed logo is read here.
  const [{ logo }, menus, ui] = await Promise.all([getBranding(), getNavigation(), getUiCopy()]);
  return (
    // en-IN: the audience, product spellings and currency are all Indian.
    <html lang="en-IN" className={`${inter.variable} ${fredoka.variable}`}>
      <body className="bg-black font-sans text-white antialiased">
        <OrganizationSchema />
        <WebSiteSchema />
        <UiCopyProvider value={ui}>
          <Providers>
            <Header logoSrc={logo} nav={menus.header} />
            <main className="min-h-[60vh]">{children}</main>
            <Footer />
          </Providers>
        </UiCopyProvider>
      </body>
    </html>
  );
}
