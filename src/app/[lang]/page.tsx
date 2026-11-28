import { notFound, redirect } from "next/navigation";
import { defaultSet, isLocale } from "@/lib/i18n";

// /zh 这样的路径直接进入该语言默认的色卡
export default async function LangIndex({ params }: PageProps<"/[lang]">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  redirect(`/${lang}/${defaultSet[lang]}`);
}
