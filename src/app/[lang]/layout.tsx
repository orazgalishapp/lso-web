import type { Metadata, Viewport } from "next";
import { Suspense } from "react";
import { Rubik } from "next/font/google";
import { locales } from "@/i18n/config";
import { getDictionary, getLocale } from "@/i18n/dictionaries";
import { SiteAnalytics } from "@/components/site/site-analytics";
import { InstallListener } from "@/components/site/install-app";
import "../globals.css";

// Rubik supports Kazakh letters (ә ғ қ ң ө ұ ү һ і) via cyrillic-ext.
const rubik = Rubik({
  variable: "--font-sans",
  subsets: ["latin", "cyrillic", "cyrillic-ext"],
});

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export const viewport: Viewport = { themeColor: "#F7F5FF" };

export async function generateMetadata(): Promise<Metadata> {
  const dict = await getDictionary();
  return {
    metadataBase: new URL("https://uilearn.kz"),
    title: { default: dict.meta.title, template: "%s · UiLearn" },
    description: dict.meta.description,
    // The name under the icon on an iPhone.
    appleWebApp: { capable: true, title: "UiLearn", statusBarStyle: "default" },
  };
}

/**
 * Shared shell for the whole site. The public pages add the site header/footer in (site)/layout.tsx;
 * the student area (/app) has its own layout with the left menu.
 */
export default async function RootLayout({ children }: LayoutProps<"/[lang]">) {
  const lang = await getLocale();

  return (
    <html lang={lang} className={`${rubik.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col bg-page">
        <InstallListener />
        {children}
        {/* Reads the page address: inside Suspense so pages can still be built ahead of time. */}
        <Suspense fallback={null}>
          <SiteAnalytics />
        </Suspense>
      </body>
    </html>
  );
}
