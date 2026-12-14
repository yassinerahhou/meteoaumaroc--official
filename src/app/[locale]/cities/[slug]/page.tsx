import type { Metadata } from "next";
import { notFound } from "next/navigation";
import CityWeatherPage from "@/app/[locale]/cities/CityWeatherPage";
import { MOROCCAN_CITIES } from "@/app/lib/cities";
import { asLocale, localizedAlternates, localizedUrl } from "@/app/lib/site";

import { getForecastData, getWeatherData } from "@/app/lib/openWeather";

export const revalidate = 600;

interface Props {
  params: { slug: string; locale: string };
}

const BASE_URL = "https://www.meteoaumaroc.com";
const CITIES_BY_SLUG = Object.fromEntries(MOROCCAN_CITIES.map((city) => [city.slug, city]));

export const dynamicParams = false;

export function generateStaticParams() {
  const locales = ["fr", "ar", "en"];
  const params: { slug: string; locale: string }[] = [];
  
  locales.forEach((locale) => {
    MOROCCAN_CITIES.forEach((city) => {
      params.push({ slug: city.slug, locale });
    });
  });
  
  return params;
}

export function generateMetadata({ params }: Props): Metadata {
  const city = CITIES_BY_SLUG[params.slug];
  const locale = asLocale(params.locale);
  if (!city) {
    return { title: "Ville introuvable | MeteoAuMaroc" };
  }

  const title = locale === "ar" 
    ? `الطقس في ${city.nameAr || city.name} | توقعات 5 أيام | MeteoAuMaroc`
    : locale === "en"
    ? `${city.name} Weather | Current Conditions & 5-Day Forecast | MeteoAuMaroc`
    : `Météo ${city.name} | Temps actuel et prévisions 5 jours`;
    
  const description = locale === "ar"
    ? `طقس ${city.nameAr || city.name} الآن وتوقعات 5 أيام: الحرارة، المطر، الرطوبة، الرياح وجودة الهواء.`
    : locale === "en"
    ? `Current ${city.name} weather and 5-day forecast: temperature, rain chance, humidity, wind and air quality.`
    : `Météo actuelle à ${city.name} et prévisions 5 jours : température, pluie, humidité, vent et qualité de l'air.`;
    
  const url = localizedUrl(locale, `/cities/${city.slug}`);

  return {
    title: { absolute: title },
    description,
    keywords: [
      `météo ${city.name.toLowerCase()}`,
      `meteo ${city.name.toLowerCase()}`,
      `weather ${city.name.toLowerCase()}`,
      `prévisions ${city.name.toLowerCase()}`,
      "météo maroc",
      "weather morocco",
    ],
    alternates: localizedAlternates(locale, `/cities/${city.slug}`),
    openGraph: {
      title,
      description,
      url,
      type: "website",
      siteName: "MeteoAuMaroc",
      images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: `Météo ${city.name}` }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: ["/twitter-image"],
    },
  };
}

function buildSchemas(city: (typeof MOROCCAN_CITIES)[number], locale: string) {
  const url = `${BASE_URL}/${locale}/cities/${city.slug}`;

  return [
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Accueil", item: `${BASE_URL}/${locale}` },
        { "@type": "ListItem", position: 2, name: "Météo villes Maroc", item: `${BASE_URL}/${locale}/cities` },
        { "@type": "ListItem", position: 3, name: `Météo ${city.name}`, item: url },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "WebPage",
      name: `Météo ${city.name}`,
      url,
      description: city.description,
      inLanguage: [locale],
      about: {
        "@type": "City",
        name: city.name,
        alternateName: city.nameAr,
        containedInPlace: { "@type": "Country", name: "Maroc" },
      },
    },
  ];
}

export default async function CityPage({ params }: Props) {
  const { slug, locale } = params;
  const city = CITIES_BY_SLUG[slug];
  if (!city) {
    notFound();
  }

  const [initialWeather, initialForecast] = await Promise.all([
    getWeatherData(String(city.lat), String(city.lon), locale),
    getForecastData(String(city.lat), String(city.lon), locale),
  ]);

  const schemas = buildSchemas(city, locale);

  return (
    <>
      {schemas.map((schema, index) => (
        <script
          key={index}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
      ))}
      <CityWeatherPage
        cityName={city.name}
        slug={city.slug}
        lat={city.lat}
        lon={city.lon}
        region={city.region}
        description={city.description || ""}
        descriptionAr={city.descriptionAr}
        descriptionEn={city.descriptionEn}
        initialWeather={initialWeather}
        initialForecast={initialForecast}
        initialLocale={locale as "fr" | "ar" | "en"}
      />
    </>
  );
}
