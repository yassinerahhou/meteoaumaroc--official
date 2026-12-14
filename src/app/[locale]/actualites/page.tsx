import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { asLocale, localizedAlternates } from "@/app/lib/site";
import { ARTICLES } from "@/app/lib/articles";
import "./guides.css";

interface Props { params: { locale: string } }

export function generateMetadata({ params }: Props): Metadata {
  const locale = asLocale(params.locale);
  const title = locale === "ar" ? "أدلة الطقس في المغرب | MeteoAuMaroc" : locale === "en" ? "Morocco Weather Guides | MeteoAuMaroc" : "Guides météo du Maroc | MeteoAuMaroc";
  const description = locale === "ar" ? "أدلة عملية لفهم توقعات الطقس والبيانات الجوية في المغرب." : locale === "en" ? "Practical guides to understanding weather forecasts and data in Morocco." : "Guides pratiques pour comprendre les prévisions et les données météo au Maroc.";
  return { title: { absolute: title }, description, alternates: localizedAlternates(locale, "/actualites") };
}

const COPY = {
  fr: { label: "MeteoAuMaroc / Le journal", title: "Le Maroc,\nsous tous ses ciels.", intro: "Des repères clairs pour comprendre le temps, choisir le bon moment et partir mieux préparé.", image: "Paysage de l'Atlas sous des nuages de pluie au coucher du soleil, illustration éditoriale générée", collection: "La collection", collectionIntro: "Cinq lectures pour aller au-delà du simple pictogramme météo.", spotlight: "À lire en premier", read: "Lire le guide", index: "Tous les guides", length: "Guide pratique", next: "Pour aller plus loin", climate: "Comprendre les régions climatiques", season: "Choisir quand partir", cities: "Voir les prévisions par ville", note: "Les prévisions évoluent. Pour les alertes et décisions de sécurité, consultez les bulletins officiels." },
  en: { label: "MeteoAuMaroc / Journal", title: "Morocco, beneath\nevery sky.", intro: "Clear guidance to understand the weather, choose the right time and travel better prepared.", image: "Atlas landscape under rain clouds at sunset, generated editorial illustration", collection: "The collection", collectionIntro: "Five reads that go beyond a single weather icon.", spotlight: "Start here", read: "Read the guide", index: "All guides", length: "Practical guide", next: "Explore further", climate: "Understand Morocco's climate regions", season: "Choose when to travel", cities: "See city forecasts", note: "Forecasts change. For alerts and safety decisions, consult official bulletins." },
  ar: { label: "MeteoAuMaroc / المجلة", title: "المغرب تحت\nكل سماء.", intro: "معلومات واضحة لفهم الطقس واختيار الوقت المناسب والاستعداد قبل السفر.", image: "مشهد من جبال الأطلس تحت غيوم المطر وقت الغروب، رسم تحريري مولد", collection: "مجموعة الأدلة", collectionIntro: "خمس قراءات تتجاوز رمز الطقس الواحد.", spotlight: "ابدأ هنا", read: "اقرأ الدليل", index: "كل الأدلة", length: "دليل عملي", next: "اكتشف المزيد", climate: "افهم المناطق المناخية", season: "اختر وقت السفر", cities: "توقعات المدن", note: "تتغير التوقعات. للتحذيرات وقرارات السلامة، راجع النشرات الرسمية." },
};

export default function BlogHubPage({ params }: Props) {
  const locale = asLocale(params.locale);
  const c = COPY[locale];
  const lead = ARTICLES.find(item => item.slug === "comprendre-previsions-meteo-maroc") ?? ARTICLES[0];
  const rest = ARTICLES.filter(item => item.slug !== lead.slug);
  return <main className="journal" dir={locale === "ar" ? "rtl" : "ltr"}>
    <section className="journal-hero">
      <Image src="/images/editorial/atlas-after-rain.webp" alt={c.image} fill priority sizes="100vw" className="journal-hero-image" />
      <div className="journal-hero-shade" />
      <div className="journal-container journal-hero-content">
        <p className="journal-overline">{c.label}</p>
        <h1>{c.title}</h1>
        <p className="journal-intro">{c.intro}</p>
        <a href="#guides" className="journal-scroll">{c.collection}<span aria-hidden="true">↓</span></a>
      </div>
      <div className="journal-hero-bottom journal-container"><span>31° 47′ N · 7° 05′ W</span><span>MAROC / MOROCCO</span></div>
    </section>
    <div className="journal-container">
      <section id="guides" className="journal-section" aria-labelledby="collection-title">
        <div className="journal-section-header"><div><p className="journal-overline">01 / {c.collection}</p><h2 id="collection-title">{c.collection}</h2></div><p>{c.collectionIntro}</p></div>
        <div className="journal-layout">
          <Link href={`/${locale}/actualites/${lead.slug}`} className="journal-lead">
            <div className="journal-lead-photo"><Image src="/images/editorial/atlas-after-rain.webp" alt={c.image} fill sizes="(max-width: 850px) 100vw, 50vw" /></div>
            <div className="journal-lead-copy"><span className="journal-overline">{c.spotlight} / 01</span><h3>{lead.title[locale]}</h3><p>{lead.excerpt[locale]}</p><span className="journal-text-link">{c.read}<span aria-hidden="true">↗</span></span></div>
          </Link>
          <div className="journal-list" aria-label={c.index}>{rest.map((item, index) => <Link key={item.slug} href={`/${locale}/actualites/${item.slug}`} className="journal-item"><span className="journal-number">{String(index + 2).padStart(2,"0")}</span><span className="journal-item-body"><span className="journal-item-type">{c.length}</span><strong>{item.title[locale]}</strong><small>{item.excerpt[locale]}</small></span><span className="journal-arrow" aria-hidden="true">↗</span></Link>)}</div>
        </div>
      </section>
      <section className="journal-next" aria-labelledby="next-title"><p className="journal-overline">02 / {c.next}</p><h2 id="next-title">{c.next}</h2><div className="journal-next-grid"><Link href={`/${locale}/morocco-climate-guide`}>{c.climate}<span>↗</span></Link><Link href={`/${locale}/best-time-to-visit-morocco`}>{c.season}<span>↗</span></Link><Link href={`/${locale}/cities`}>{c.cities}<span>↗</span></Link></div></section>
      <p className="journal-note">{c.note}</p>
    </div>
  </main>;
}
