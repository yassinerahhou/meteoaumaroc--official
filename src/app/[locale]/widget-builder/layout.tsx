import type { Metadata } from "next";
import { asLocale, localizedAlternates } from "@/app/lib/site";

export function generateMetadata({ params }: { params: { locale: string } }): Metadata {
  const locale = asLocale(params.locale);
  const title = locale === "ar"
    ? "أداة طقس مجانية لموقعك | MeteoAuMaroc"
    : locale === "en"
    ? "Free Morocco Weather Widget for Your Website | MeteoAuMaroc"
    : "Widget météo gratuit pour votre site | MeteoAuMaroc";
  const description = locale === "ar"
    ? "أنشئ أداة طقس لمدينة مغربية وأضفها إلى موقعك."
    : locale === "en"
    ? "Create a Morocco city weather widget and embed it on your website."
    : "Créez un widget météo pour une ville du Maroc et intégrez-le à votre site.";

  return {
    title: { absolute: title },
    description,
    alternates: localizedAlternates(locale, "/widget-builder"),
  };
}

export default function WidgetBuilderLayout({ children }: { children: React.ReactNode }) {
  return children;
}
