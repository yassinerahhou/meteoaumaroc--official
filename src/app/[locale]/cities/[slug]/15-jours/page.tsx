import { permanentRedirect } from "next/navigation";
import { MOROCCAN_CITIES } from "@/app/lib/cities";
import { asLocale } from "@/app/lib/site";

export const dynamicParams = false;

export function generateStaticParams() {
  return ["fr", "ar", "en"].flatMap((locale) =>
    MOROCCAN_CITIES.map((city) => ({ locale, slug: city.slug })),
  );
}

export default function RetiredFifteenDayPage({ params }: { params: { locale: string; slug: string } }) {
  permanentRedirect(`/${asLocale(params.locale)}/cities/${params.slug}`);
}
