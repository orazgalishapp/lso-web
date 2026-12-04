import { getDictionary, getLocale } from "@/i18n/dictionaries";
import { SiteHeader } from "@/components/site/header";
import { SiteFooter } from "@/components/site/footer";

/** Public website pages: header on top, footer at the bottom. */
export default async function SiteLayout({ children }: LayoutProps<"/[lang]">) {
  const lang = await getLocale();
  const dict = await getDictionary();

  return (
    <>
      <SiteHeader lang={lang} dict={dict} />
      <main className="flex-1">{children}</main>
      <SiteFooter lang={lang} dict={dict} />
    </>
  );
}
