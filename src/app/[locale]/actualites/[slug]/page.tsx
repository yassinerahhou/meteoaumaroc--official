import type { Metadata } from "next";
import { notFound, permanentRedirect } from "next/navigation";
import { asLocale, localizedAlternates } from "@/app/lib/site";
import { ARTICLES } from "@/app/lib/articles";
import Link from "next/link";
import AuthorBio from "@/app/components/AuthorBio";

interface Props {
  params: { slug: string; locale: string };
}

export function generateStaticParams() {
  const locales = ["fr", "ar", "en"];
  const params: { slug: string; locale: string }[] = [];
  locales.forEach((locale) => {
    ARTICLES.forEach((article) => {
      params.push({ slug: article.slug, locale });
    });
  });
  return params;
}

export function generateMetadata({ params }: Props): Metadata {
  const article = ARTICLES.find(a => a.slug === params.slug);
  const locale = asLocale(params.locale);
  if (!article) return { title: "Introuvable" };

  return {
    title: { absolute: `${article.title[locale]} | MeteoAuMaroc` },
    description: article.excerpt[locale],
    alternates: localizedAlternates(locale, `/actualites/${article.slug}`),
    openGraph: {
      type: "article",
      publishedTime: article.date,
    }
  };
}

export default function ArticlePage({ params }: Props) {
  if (params.slug === "meteo-ramadan-2026") {
    permanentRedirect(`/${asLocale(params.locale)}/actualites/comprendre-previsions-meteo-maroc`);
  }
  const article = ARTICLES.find(a => a.slug === params.slug);
  if (!article) notFound();

  const locale = asLocale(params.locale);

  // Structured data for the editorial article.
  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: article.title[locale],
    datePublished: article.date,
    dateModified: article.date,
    author: [{
      "@type": "Organization",
      name: "MeteoAuMaroc",
      url: "https://www.meteoaumaroc.com"
    }]
  };

  return (
    <article className="container" style={{ maxWidth: 800, padding: "3rem 1rem", minHeight: "70vh" }}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
      />
      
      <div style={{ marginBottom: "2rem" }}>
        <Link href={`/${locale}/actualites`} style={{ color: "var(--color-primary)", textDecoration: "none", fontWeight: 600 }}>
          ← {locale === "ar" ? "العودة إلى الأخبار" : locale === "en" ? "Back to News" : "Retour aux actualités"}
        </Link>
      </div>

      <header style={{ marginBottom: "3rem" }}>
        <div style={{ color: "var(--color-primary)", fontWeight: 600, marginBottom: "1rem" }}>
          {new Date(article.date).toLocaleDateString(locale, { year: 'numeric', month: 'long', day: 'numeric' })}
        </div>
        <h1 style={{ fontSize: "2.5rem", fontWeight: 900, lineHeight: 1.2, marginBottom: "1.5rem" }}>
          {article.title[locale]}
        </h1>
        <p style={{ fontSize: "1.2rem", color: "var(--color-text-muted)", lineHeight: 1.6, fontWeight: 500 }}>
          {article.excerpt[locale]}
        </p>
      </header>

      <div style={{ fontSize: "1.1rem", lineHeight: 1.8, color: "var(--color-text)", marginBottom: "4rem" }} className="prose">
        {article.content[locale]}
      </div>

      <hr style={{ borderTop: "1px solid var(--color-border)", marginBottom: "3rem" }} />
      <AuthorBio locale={locale} />
    </article>
  );
}
