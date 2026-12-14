import type { Metadata } from "next";
import { notFound } from "next/navigation";
import CityWeatherPage from "@/app/[locale]/cities/CityWeatherPage";
import ForecastFocus from "@/app/[locale]/cities/ForecastFocus";
import { MOROCCAN_CITIES } from "@/app/lib/cities";
import { asLocale, localizedAlternates, localizedUrl } from "@/app/lib/site";
import { getForecastData, getWeatherData } from "@/app/lib/openWeather";

export const revalidate = 600;

interface Props {
  params: { slug: string; locale: string };
}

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
  if (!city) return { title: "Ville introuvable | MeteoAuMaroc" };

  const title = locale === "ar" 
    ? `طقس ${city.nameAr || city.name} كل ثلاث ساعات | MeteoAuMaroc`
    : locale === "en"
    ? `${city.name} Weather Every 3 Hours | MeteoAuMaroc`
    : `Météo à ${city.name} toutes les 3 heures | Prévisions`;
    
  const description = locale === "ar"
    ? `توقعات الطقس كل ثلاث ساعات في ${city.nameAr || city.name}: الحرارة واحتمال المطر والرياح خلال اليوم القادم.`
    : locale === "en"
    ? `Weather forecast every three hours for ${city.name}, with temperature, rain chance and wind for the next day.`
    : `Prévisions météo toutes les trois heures à ${city.name} : température, risque de pluie et vent pour la journée à venir.`;
    
  const url = localizedUrl(locale, `/cities/${city.slug}/heure-par-heure`);

  return {
    title: { absolute: title }, description,
    alternates: localizedAlternates(locale, `/cities/${city.slug}/heure-par-heure`),
    openGraph: { title, description, url, type: "website", siteName: "MeteoAuMaroc" },
  };
}

export default async function HourlyPage({ params }: Props) {
  const { slug, locale } = params;
  const city = CITIES_BY_SLUG[slug];
  if (!city) notFound();

  const [initialWeather, initialForecast] = await Promise.all([
    getWeatherData(String(city.lat), String(city.lon), locale),
    getForecastData(String(city.lat), String(city.lon), locale),
  ]);

  return (
    <>
      <ForecastFocus city={city.name} slug={city.slug} locale={asLocale(locale)} forecast={initialForecast} mode="hourly" />
      <CityWeatherPage
        isSubpage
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
