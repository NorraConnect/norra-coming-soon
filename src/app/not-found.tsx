import Link from "next/link";
import { getTranslations } from "next-intl/server";

/** 404 page with a link back to the home page; also used when RLS hides an object. */
export default async function NotFound() {
  const t = await getTranslations("Errors");

  return (
    <main
      id="main-content"
      className="mx-auto flex w-full max-w-3xl flex-1 flex-col justify-center gap-6 px-6 py-16"
    >
      <h1 className="text-4xl font-bold tracking-tight">{t("notFoundTitle")}</h1>
      <p className="text-lg">{t("notFoundDescription")}</p>
      <p>
        <Link
          href="/"
          className="text-lg font-medium underline underline-offset-4 hover:no-underline focus-visible:rounded-sm focus-visible:ring-4 focus-visible:ring-ring focus-visible:outline-none"
        >
          {t("backHome")}
        </Link>
      </p>
    </main>
  );
}
