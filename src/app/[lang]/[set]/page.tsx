import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Palette from "@/components/Palette";
import {
  dicts,
  isLocale,
  isSetId,
  localeLabel,
  locales,
  setIds,
} from "@/lib/i18n";
import { getColors, setMeta } from "@/lib/sets";

export function generateStaticParams() {
  return setIds.map((set) => ({ set }));
}

export async function generateMetadata({
  params,
}: PageProps<"/[lang]/[set]">): Promise<Metadata> {
  const { lang, set } = await params;
  if (!isLocale(lang) || !isSetId(set)) return {};
  return {
    title: dicts[lang].sets[set].name,
    alternates: {
      canonical: `/${lang}/${set}`,
      languages: Object.fromEntries(locales.map((l) => [l, `/${l}/${set}`])),
    },
  };
}

export default async function SetPage({ params }: PageProps<"/[lang]/[set]">) {
  const { lang, set } = await params;
  if (!isLocale(lang) || !isSetId(set)) notFound();
  const t = dicts[lang];
  const colors = getColors(set, lang);

  return (
    <Palette
      key={set}
      colors={colors}
      meta={setMeta[set]}
      labels={{
        title: t.title,
        tagline: t.tagline,
        setName: t.sets[set].name,
        source: t.sets[set].source,
        count: t.count(colors.length),
        copy: t.copy,
        copied: t.copied,
        language: t.language,
        palette: t.palette,
        approx: t.approx,
      }}
      sets={setIds.map((id) => ({
        id,
        short: t.sets[id].short,
        name: t.sets[id].name,
        href: `/${lang}/${id}`,
        active: id === set,
      }))}
      langs={locales.map((l) => ({
        id: l,
        label: localeLabel[l],
        href: `/${l}/${set}`,
        active: l === lang,
      }))}
    />
  );
}
