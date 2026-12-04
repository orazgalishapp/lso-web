import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";
import { href } from "@/i18n/config";
import { getDictionary, getLocale } from "@/i18n/dictionaries";
import { SiteHeader } from "@/components/site/header";
import { SiteFooter } from "@/components/site/footer";

export default async function NotFound() {
  const lang = await getLocale();
  const dict = await getDictionary();
  return (
    <>
      <SiteHeader lang={lang} dict={dict} />
      <main className="flex-1">
        <div className="mx-auto max-w-xl px-4 py-24 text-center">
          <p className="text-6xl font-semibold text-brand">404</p>
          <h1 className="mt-4 text-2xl font-semibold">{dict.notFound.title}</h1>
          <p className="mt-2 text-muted-foreground">{dict.notFound.text}</p>
          <Link href={href(lang)} className={`${buttonVariants({ size: "xl" })} mt-8`}>
            {dict.notFound.home}
          </Link>
        </div>
      </main>
      <SiteFooter lang={lang} dict={dict} />
    </>
  );
}
