import type { Metadata } from "next";
import FaqContent from "./FaqContent";
import { asLocale, localizedAlternates, localizedUrl } from "@/app/lib/site";

export function generateMetadata({ params }: { params: { locale: string } }): Metadata {
  const locale = asLocale(params.locale);
  const copy = {
    fr: { title: "FAQ météo — Sources, mises à jour et couverture", description: "Réponses sur les sources, la fréquence des mises à jour, les villes couvertes et la confidentialité." },
    ar: { title: "الأسئلة الشائعة حول الطقس ومصادر البيانات", description: "إجابات حول مصادر الطقس وتواتر التحديث والمدن المشمولة والخصوصية." },
    en: { title: "Weather FAQ — Sources, Updates, and Coverage", description: "Answers about data sources, update frequency, covered cities and privacy." },
  }[locale];
  return {
    ...copy,
    alternates: localizedAlternates(locale, "/pages/faq"),
    openGraph: { ...copy, url: localizedUrl(locale, "/pages/faq") },
  };
}

export default function FaqPage() {
  return <FaqContent />;
}
