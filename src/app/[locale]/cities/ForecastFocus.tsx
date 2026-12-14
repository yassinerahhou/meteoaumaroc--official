import Link from "next/link";
import type { ForecastData, ForecastItem } from "@/app/lib/openWeather";
import type { SiteLocale } from "@/app/lib/site";

type Mode = "weekend" | "hourly";
const DATE_LOCALE = { fr: "fr-MA", ar: "ar-MA", en: "en-GB" };

function labels(locale: SiteLocale, mode: Mode, city: string) {
  if (locale === "ar") return mode === "weekend"
    ? { heading: `توقعات نهاية الأسبوع في ${city}`, intro: "توقعات السبت والأحد المتاحة خلال الأيام الخمسة القادمة، بفواصل ثلاث ساعات.", empty: "توقعات نهاية الأسبوع غير متاحة بعد ضمن نطاق التوقعات الحالي.", time: "الوقت", temp: "الحرارة", rain: "احتمال المطر", wind: "الرياح", source: "المصدر: OpenWeatherMap؛ التوقعات تقديرية وقد تتغير.", back: "طقس المدينة" }
    : { heading: `توقعات الطقس في ${city} كل ثلاث ساعات`, intro: "توقعات الـ 24 ساعة القادمة بفواصل ثلاث ساعات. لا تتوفر بيانات لكل ساعة من هذا المصدر.", empty: "التوقعات غير متاحة الآن.", time: "الوقت", temp: "الحرارة", rain: "احتمال المطر", wind: "الرياح", source: "المصدر: OpenWeatherMap؛ التوقعات تقديرية وقد تتغير.", back: "طقس المدينة" };
  if (locale === "en") return mode === "weekend"
    ? { heading: `${city} weekend weather forecast`, intro: "Available Saturday and Sunday forecasts within the next five days, at three-hour intervals.", empty: "The coming weekend is outside the currently available forecast range.", time: "Time", temp: "Temperature", rain: "Rain chance", wind: "Wind", source: "Source: OpenWeatherMap. Forecasts are estimates and may change.", back: "City weather" }
    : { heading: `${city} weather every three hours`, intro: "The next 24 hours at three-hour intervals. This source does not provide hourly observations.", empty: "Forecast data is currently unavailable.", time: "Time", temp: "Temperature", rain: "Rain chance", wind: "Wind", source: "Source: OpenWeatherMap. Forecasts are estimates and may change.", back: "City weather" };
  return mode === "weekend"
    ? { heading: `Météo du week-end à ${city}`, intro: "Prévisions disponibles pour samedi et dimanche dans les cinq prochains jours, par tranches de trois heures.", empty: "Le prochain week-end est hors de la période de prévision actuellement disponible.", time: "Heure", temp: "Température", rain: "Risque de pluie", wind: "Vent", source: "Source : OpenWeatherMap. Les prévisions sont estimatives et peuvent évoluer.", back: "Météo de la ville" }
    : { heading: `Météo à ${city} toutes les trois heures`, intro: "Prévisions des prochaines 24 heures par tranches de trois heures. Cette source ne fournit pas de relevés horaires.", empty: "Prévisions indisponibles pour le moment.", time: "Heure", temp: "Température", rain: "Risque de pluie", wind: "Vent", source: "Source : OpenWeatherMap. Les prévisions sont estimatives et peuvent évoluer.", back: "Météo de la ville" };
}

function selectItems(forecast: ForecastData | null, mode: Mode): ForecastItem[] {
  if (!forecast?.list) return [];
  const now = Date.now() / 1000;
  const future = forecast.list.filter((item) => item.dt >= now);
  return mode === "hourly"
    ? future.slice(0, 8)
    : future.filter((item) => {
        const day = new Date(`${item.dt_txt.slice(0, 10)}T12:00:00Z`).getUTCDay();
        return day === 0 || day === 6;
      });
}

export default function ForecastFocus({ city, slug, locale, forecast, mode }: {
  city: string;
  slug: string;
  locale: SiteLocale;
  forecast: ForecastData | null;
  mode: Mode;
}) {
  const copy = labels(locale, mode, city);
  const items = selectItems(forecast, mode);
  return (
    <section className="container" style={{ padding: "2rem 1rem", maxWidth: 960 }}>
      <nav style={{ marginBottom: "1rem" }}><Link href={`/${locale}/cities/${slug}`}>{copy.back}</Link></nav>
      <h1 style={{ fontSize: "1.6rem", fontWeight: 800, marginBottom: ".5rem" }}>{copy.heading}</h1>
      <p style={{ color: "var(--color-text-muted)", marginBottom: "1.5rem" }}>{copy.intro}</p>
      {items.length ? (
        <div style={{ overflowX: "auto" }}>
          <table style={{ width: "100%", borderCollapse: "collapse", textAlign: locale === "ar" ? "right" : "left" }}>
            <thead><tr>{[copy.time, copy.temp, copy.rain, copy.wind].map((label) => <th key={label} scope="col" style={{ padding: ".75rem", borderBottom: "2px solid var(--color-border)" }}>{label}</th>)}</tr></thead>
            <tbody>{items.map((item) => (
              <tr key={item.dt}>
                <th scope="row" style={{ padding: ".75rem", borderBottom: "1px solid var(--color-border)", whiteSpace: "nowrap" }}>
                  {new Date(item.dt * 1000).toLocaleString(DATE_LOCALE[locale], { weekday: "short", day: "numeric", month: "short", hour: "2-digit", minute: "2-digit", timeZone: "Africa/Casablanca" })}
                </th>
                <td style={{ padding: ".75rem", borderBottom: "1px solid var(--color-border)" }}>{Math.round(item.main.temp)}°C</td>
                <td style={{ padding: ".75rem", borderBottom: "1px solid var(--color-border)" }}>{Math.round((item.pop ?? 0) * 100)}%</td>
                <td style={{ padding: ".75rem", borderBottom: "1px solid var(--color-border)" }}>{Math.round(item.wind.speed * 3.6)} km/h</td>
              </tr>
            ))}</tbody>
          </table>
        </div>
      ) : <p>{copy.empty}</p>}
      <p style={{ fontSize: ".8rem", color: "var(--color-text-muted)", marginTop: "1rem" }}>{copy.source}</p>
    </section>
  );
}
