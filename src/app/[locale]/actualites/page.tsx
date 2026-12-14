import type { Metadata } from "next";
import Link from "next/link";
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
  fr: { eyebrow: "LE CARNET MÉTÉO", title: "Comprendre le ciel.\nDécider avec confiance.", intro: "Des guides utiles pour lire les prévisions, comparer les régions du Maroc et préparer votre prochaine sortie.", featured: "À LA UNE · GUIDE PRATIQUE", read: "Lire le guide", explore: "Explorer par besoin", foundation: "Les bases", foundationText: "Interprétez température, pluie et vent avant de partir.", region: "Choisir sa région", regionText: "Du littoral à l’Atlas : les grands contrastes climatiques.", season: "Choisir sa saison", seasonText: "Trouvez la bonne période selon votre destination.", tools: "Passer à l’action", weather: "Voir la météo des villes", radar: "Explorer la carte des pluies", air: "Comprendre la qualité de l’air", note: "Nos guides expliquent les données disponibles et leurs limites. Pour les alertes et décisions de sécurité, consultez les bulletins officiels." },
  en: { eyebrow: "THE WEATHER JOURNAL", title: "Understand the sky.\nPlan with confidence.", intro: "Useful guides to read forecasts, compare Morocco’s regions and plan your next outing.", featured: "FEATURED · PRACTICAL GUIDE", read: "Read the guide", explore: "Explore by need", foundation: "The basics", foundationText: "Read temperature, rain and wind before you leave.", region: "Choose a region", regionText: "From the coast to the Atlas: Morocco’s climate contrasts.", season: "Choose a season", seasonText: "Find the right time for your destination.", tools: "Put it to use", weather: "Explore city forecasts", radar: "Explore the rain map", air: "Understand air quality", note: "Our guides explain the available data and its limits. For alerts and safety decisions, consult official bulletins." },
  ar: { eyebrow: "دفتر الطقس", title: "افهم السماء.\nخطط بثقة.", intro: "أدلة مفيدة لقراءة التوقعات ومقارنة مناطق المغرب والتخطيط لخروجك القادم.", featured: "دليل مميز · دليل عملي", read: "اقرأ الدليل", explore: "استكشف حسب حاجتك", foundation: "الأساسيات", foundationText: "افهم الحرارة والمطر والرياح قبل الخروج.", region: "اختر المنطقة", regionText: "من الساحل إلى الأطلس: تنوع مناخ المغرب.", season: "اختر الموسم", seasonText: "اعرف الوقت المناسب لوجهتك.", tools: "ابدأ التخطيط", weather: "توقعات المدن", radar: "خريطة الأمطار", air: "افهم جودة الهواء", note: "توضح أدلتنا البيانات المتاحة وحدودها. للتحذيرات وقرارات السلامة، راجع النشرات الرسمية." },
};

export default function BlogHubPage({ params }: Props) {
  const locale = asLocale(params.locale);
  const c = COPY[locale];
  const article = ARTICLES[0];
  return <main className="guides" dir={locale === "ar" ? "rtl" : "ltr"}>
    <section className="guides-hero">
      <div className="guides-orbit guides-orbit-one" aria-hidden="true" /><div className="guides-orbit guides-orbit-two" aria-hidden="true" />
      <div className="guides-container guides-hero-inner">
        <span className="guides-eyebrow"><span className="guides-dot" />{c.eyebrow}</span>
        <h1>{c.title}</h1>
        <p>{c.intro}</p>
        <a className="guides-hero-link" href="#guides-explore">{c.explore} <span aria-hidden="true">↘</span></a>
      </div>
      <div className="guides-hero-footer guides-container"><span>MAROC · 31°N / 7°W</span><span>FR / AR / EN</span></div>
    </section>
    <div className="guides-container guides-body">
      <section className="guides-featured" aria-labelledby="featured-title">
        <div className="guides-feature-art" aria-hidden="true"><div className="guides-sun"/><div className="guides-hill guides-hill-back"/><div className="guides-hill guides-hill-front"/><span>01 / 01</span></div>
        <div className="guides-feature-content"><span className="guides-kicker">{c.featured}</span><h2 id="featured-title">{article.title[locale]}</h2><p>{article.excerpt[locale]}</p><Link className="guides-button" href={`/${locale}/actualites/${article.slug}`}>{c.read}<span aria-hidden="true">↗</span></Link></div>
      </section>
      <section className="guides-section" aria-labelledby="all-guides-title">
        <div className="guides-section-heading"><span>01 — {c.explore}</span><h2 id="all-guides-title">{c.explore}</h2></div>
        <div className="guides-grid">{ARTICLES.map((item, index) => <Link className="guides-tile" href={`/${locale}/actualites/${item.slug}`} key={item.slug}><span className="guides-tile-icon" aria-hidden="true">{index === 0 ? "◌" : index === 1 ? "⌁" : "☼"}</span><span className="guides-tile-number">{String(index + 1).padStart(2, "0")}</span><h3>{item.title[locale]}</h3><p>{item.excerpt[locale]}</p><span className="guides-tile-arrow" aria-hidden="true">↗</span></Link>)}</div>
      </section>
      <section id="guides-explore" className="guides-section" aria-labelledby="explore-title"><div className="guides-section-heading"><span>01 — {c.explore}</span><h2 id="explore-title">{c.explore}</h2></div><div className="guides-grid">
        <Link href={`/${locale}/actualites/${article.slug}`} className="guides-tile"><span className="guides-tile-icon">◌</span><span className="guides-tile-number">01</span><h3>{c.foundation}</h3><p>{c.foundationText}</p><span className="guides-tile-arrow">↗</span></Link>
        <Link href={`/${locale}/morocco-climate-guide`} className="guides-tile"><span className="guides-tile-icon">⌁</span><span className="guides-tile-number">02</span><h3>{c.region}</h3><p>{c.regionText}</p><span className="guides-tile-arrow">↗</span></Link>
        <Link href={`/${locale}/best-time-to-visit-morocco`} className="guides-tile"><span className="guides-tile-icon">☼</span><span className="guides-tile-number">03</span><h3>{c.season}</h3><p>{c.seasonText}</p><span className="guides-tile-arrow">↗</span></Link>
      </div></section>
      <section className="guides-tools" aria-labelledby="tools-title"><div><span className="guides-kicker">02 — {c.tools}</span><h2 id="tools-title">{c.tools}</h2></div><div className="guides-tools-links"><Link href={`/${locale}/cities`}>{c.weather}<span>↗</span></Link><Link href={`/${locale}/radar`}>{c.radar}<span>↗</span></Link><Link href={`/${locale}/qualite-air`}>{c.air}<span>↗</span></Link></div></section>
      <p className="guides-note">{c.note}</p>
    </div>
  </main>;
}
