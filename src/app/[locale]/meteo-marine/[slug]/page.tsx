import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { MOROCCAN_CITIES } from "@/app/lib/cities";
import { asLocale, localizedAlternates } from "@/app/lib/site";
import { getMarineData } from "@/app/lib/openMeteo";
import Link from "next/link";

export const revalidate = 3600;

interface Props {
  params: { slug: string; locale: string };
}

const COASTAL_SLUGS = [
  "casablanca", "tanger", "agadir", "essaouira", "imsouane", 
  "dakhla", "mirleft", "rabat", "el-jadida", "safi", "nador", "al-hoceima"
];

export function generateStaticParams() {
  const locales = ["fr", "ar", "en"];
  const params: { slug: string; locale: string }[] = [];
  locales.forEach((locale) => {
    COASTAL_SLUGS.forEach((slug) => {
      params.push({ slug, locale });
    });
  });
  return params;
}

export function generateMetadata({ params }: Props): Metadata {
  const city = MOROCCAN_CITIES.find(c => c.slug === params.slug);
  const locale = asLocale(params.locale);
  if (!city) return { title: "Introuvable" };

  const title = locale === "ar" 
    ? `طقس البحر وركوب الأمواج في ${city.nameAr || city.name} | MeteoAuMaroc`
    : locale === "en"
    ? `${city.name} Surf & Marine Weather Forecast | MeteoAuMaroc`
    : `Météo Marine & Surf à ${city.name} | MeteoAuMaroc`;

  const description = locale === "ar"
    ? `توقعات ارتفاع الأمواج واتجاهها ومدتها في ${city.nameAr || city.name}، المغرب.`
    : locale === "en"
    ? `Wave height, direction and period forecast for ${city.name}, Morocco.`
    : `Prévisions de hauteur, direction et période des vagues à ${city.name}, Maroc.`;
  return { title: { absolute: title }, description, alternates: localizedAlternates(locale, `/meteo-marine/${city.slug}`) };
}

export default async function MarineCityPage({ params }: Props) {
  const city = MOROCCAN_CITIES.find(c => c.slug === params.slug);
  if (!city) notFound();

  const locale = asLocale(params.locale);
  const marine = await getMarineData(String(city.lat), String(city.lon));

  if (!marine || !marine.hourly.time.length) {
    return <main className="container" style={{ maxWidth: 800, padding: "4rem 1rem", minHeight: "65vh" }}><h1>{locale === "ar" ? `طقس البحر في ${city.nameAr || city.name}` : locale === "en" ? `Marine weather in ${city.name}` : `Météo marine à ${city.name}`}</h1><p>{locale === "ar" ? "التوقعات البحرية غير متاحة حالياً. حاول لاحقاً وتحقق من النشرات الرسمية قبل نشاط في البحر." : locale === "en" ? "Marine forecast data is unavailable right now. Check back later and consult official bulletins before an activity at sea." : "Les prévisions marines sont indisponibles pour le moment. Revenez plus tard et consultez les bulletins officiels avant une activité en mer."}</p><Link href={`/${locale}/cities/${city.slug}`}>{locale === "ar" ? "طقس المدينة" : locale === "en" ? "City weather" : "Météo de la ville"} →</Link></main>;
  }

  // Get current hour index
  const now = new Date();
  const currentHour = now.toISOString().slice(0, 13) + ":00";
  let currentIndex = marine.hourly.time.findIndex(t => t.startsWith(currentHour));
  if (currentIndex === -1) currentIndex = 0;

  const currentWaveHeight = marine.hourly.wave_height[currentIndex];
  const currentWavePeriod = marine.hourly.wave_period[currentIndex];
  const currentWaveDir = marine.hourly.wave_direction[currentIndex];

  const getDirString = (deg: number) => {
    const dirs = ["N", "NE", "E", "SE", "S", "SW", "W", "NW"];
    return dirs[Math.round(deg / 45) % 8];
  };

  return (
    <div className="container" style={{ maxWidth: 900, padding: "3rem 1rem", minHeight: "70vh" }}>
      
      <div style={{ marginBottom: "2rem" }}>
        <Link href={`/${locale}/meteo-marine`} style={{ color: "var(--color-primary)", textDecoration: "none", fontWeight: 600 }}>
          ← {locale === "ar" ? "رجوع إلى طقس البحر" : locale === "en" ? "Back to Marine Weather" : "Retour à la météo marine"}
        </Link>
      </div>

      <div style={{ background: "linear-gradient(135deg, #0f172a, #1e3a8a)", color: "#fff", padding: "2.5rem", borderRadius: "var(--radius-xl)", marginBottom: "2rem", boxShadow: "var(--shadow-xl)" }}>
        <h1 style={{ fontSize: "2rem", fontWeight: 800, margin: "0 0 0.5rem" }}>
          {locale === "ar" ? `طقس البحر في ${city.nameAr || city.name}` : locale === "en" ? `${city.name} Surf Forecast` : `Météo Surf & Marine à ${city.name}`}
        </h1>
        <p style={{ opacity: 0.8, fontSize: "1rem", margin: 0 }}>
          {locale === "ar" ? "توقعات الأمواج لأقرب ساعة متاحة" : locale === "en" ? "Wave forecast for the nearest available hour" : "Prévisions de vagues pour la prochaine heure disponible"}
        </p>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(150px, 1fr))", gap: "1.5rem", marginTop: "2rem" }}>
          <div style={{ background: "rgba(255,255,255,0.1)", padding: "1.5rem", borderRadius: "12px", border: "1px solid rgba(255,255,255,0.2)", textAlign: "center" }}>
            <div style={{ fontSize: "2.5rem" }}>🌊</div>
            <div style={{ fontSize: "2rem", fontWeight: 800, marginTop: "0.5rem" }}>{currentWaveHeight} <span style={{ fontSize: "1rem" }}>m</span></div>
            <div style={{ fontSize: "0.85rem", opacity: 0.7, textTransform: "uppercase", letterSpacing: "1px", marginTop: "0.25rem" }}>{locale === "ar" ? "ارتفاع الموج" : locale === "en" ? "Wave height" : "Hauteur des vagues"}</div>
          </div>
          
          <div style={{ background: "rgba(255,255,255,0.1)", padding: "1.5rem", borderRadius: "12px", border: "1px solid rgba(255,255,255,0.2)", textAlign: "center" }}>
            <div style={{ fontSize: "2.5rem" }}>⏱️</div>
            <div style={{ fontSize: "2rem", fontWeight: 800, marginTop: "0.5rem" }}>{currentWavePeriod} <span style={{ fontSize: "1rem" }}>s</span></div>
            <div style={{ fontSize: "0.85rem", opacity: 0.7, textTransform: "uppercase", letterSpacing: "1px", marginTop: "0.25rem" }}>{locale === "ar" ? "فترة الموج" : locale === "en" ? "Wave period" : "Période des vagues"}</div>
          </div>

          <div style={{ background: "rgba(255,255,255,0.1)", padding: "1.5rem", borderRadius: "12px", border: "1px solid rgba(255,255,255,0.2)", textAlign: "center" }}>
            <div style={{ fontSize: "2.5rem" }}>🧭</div>
            <div style={{ fontSize: "2rem", fontWeight: 800, marginTop: "0.5rem" }}>{getDirString(currentWaveDir)}</div>
            <div style={{ fontSize: "0.85rem", opacity: 0.7, textTransform: "uppercase", letterSpacing: "1px", marginTop: "0.25rem" }}>{locale === "ar" ? "اتجاه الموج" : locale === "en" ? "Wave direction" : "Direction des vagues"}</div>
          </div>
        </div>
      </div>

      <h2 style={{ fontSize: "1.5rem", fontWeight: 700, marginBottom: "1.5rem" }}>
        {locale === "ar" ? "توقعات الأمواج القادمة" : locale === "en" ? "Upcoming Wave Forecast" : "Prévisions des vagues à venir"}
      </h2>
      
      <div style={{ overflowX: "auto" }}>
        <table style={{ width: "100%", borderCollapse: "collapse", textAlign: "left", minWidth: "600px" }}>
          <thead>
            <tr style={{ borderBottom: "2px solid var(--color-border)", color: "var(--color-text-muted)" }}>
              <th style={{ padding: "1rem" }}>{locale === "ar" ? "الوقت" : locale === "en" ? "Time" : "Heure"}</th>
              <th style={{ padding: "1rem" }}>{locale === "ar" ? "الارتفاع" : locale === "en" ? "Height" : "Hauteur"}</th>
              <th style={{ padding: "1rem" }}>{locale === "ar" ? "الفترة" : locale === "en" ? "Period" : "Période"}</th>
              <th style={{ padding: "1rem" }}>{locale === "ar" ? "الاتجاه" : locale === "en" ? "Direction" : "Direction"}</th>
            </tr>
          </thead>
          <tbody>
            {marine.hourly.time.slice(currentIndex, currentIndex + 24).map((timeStr, i) => (
              <tr key={timeStr} style={{ borderBottom: "1px solid var(--color-border)", background: i % 2 === 0 ? "var(--color-surface)" : "var(--color-bg)" }}>
                <td style={{ padding: "1rem", fontWeight: 600 }}>{timeStr.slice(0, 16).replace("T", " · ")}</td>
                <td style={{ padding: "1rem", fontWeight: 700, color: "var(--color-primary)" }}>{marine.hourly.wave_height[currentIndex + i]} m</td>
                <td style={{ padding: "1rem" }}>{marine.hourly.wave_period[currentIndex + i]} s</td>
                <td style={{ padding: "1rem" }}>{getDirString(marine.hourly.wave_direction[currentIndex + i])} ({marine.hourly.wave_direction[currentIndex + i]}°)</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <section style={{ marginTop: "2.5rem", lineHeight: 1.75, maxWidth: 760 }}>
        <h2>{locale === "ar" ? "كيف تقرأ هذه التوقعات؟" : locale === "en" ? "How to read this forecast" : "Comment lire ces prévisions ?"}</h2>
        <p>{locale === "ar" ? "ارتفاع الموج بالمتر هو تقدير النموذج عند إحداثيات المدينة، وقد تختلف الظروف على الشاطئ. الفترة بالثواني هي الزمن بين موجتين متتاليتين؛ لا يعني الرقم وحده أن البحر آمن. يشير الاتجاه إلى جهة قدوم الموج." : locale === "en" ? "Wave height in metres is a model estimate near the city coordinates; conditions at a beach may differ. Period in seconds is the time between successive waves. Neither figure alone indicates that the sea is safe. Direction indicates where waves come from." : "La hauteur en mètres est une estimation du modèle près des coordonnées de la ville ; les conditions sur une plage peuvent différer. La période en secondes est le temps entre deux vagues successives. Aucune de ces valeurs ne suffit à juger la sécurité en mer. La direction indique d'où viennent les vagues."}</p>
        <p>{locale === "ar" ? "يعرض الجدول الساعات الأربع والعشرين القادمة المتاحة من Open-Meteo Marine، بتوقيت المغرب. لا يشمل المد والجزر أو التيارات أو حالة الشواطئ أو التحذيرات الرسمية. راجع الجهات المختصة والتعليمات الميدانية قبل السباحة أو الإبحار." : locale === "en" ? "The table shows the next 24 available hourly forecasts from Open-Meteo Marine in Morocco local time. It does not include tides, currents, beach conditions or official warnings. Check local authorities and on-site guidance before swimming or boating." : "Le tableau montre les 24 prochaines prévisions horaires disponibles d'Open-Meteo Marine, en heure locale marocaine. Il ne comprend pas les marées, les courants, l'état des plages ni les alertes officielles. Consultez les autorités et les consignes sur place avant la baignade ou la navigation."}</p>
        <Link href={`/${locale}/cities/${city.slug}`}>{locale === "ar" ? "شاهد طقس المدينة والرياح" : locale === "en" ? "See city weather and wind" : "Voir la météo et le vent de la ville"} →</Link>
      </section>
    </div>
  );
}
