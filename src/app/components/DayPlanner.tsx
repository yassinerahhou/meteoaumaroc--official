"use client";

import { useLanguage } from "@/app/lib/LanguageContext";

type Slot = { dt: number; main: { temp: number }; wind: { speed: number }; pop?: number; weather: { icon: string }[] };

export default function DayPlanner({ slots, offset }: { slots: Slot[]; offset: number }) {
  const { locale, formatTemp } = useLanguage();
  const copy = {
    fr: { title: "Votre prochaine sortie", intro: "Comparez les prochaines plages de trois heures.", best: "Créneau à privilégier", empty: "Aucun créneau diurne ne remplit ces critères dans les prochaines 24 heures.", rain: "Risque de pluie", wind: "Vent", why: "Comment ce créneau est choisi", method: "Parmi les huit prochaines prévisions : journée, risque de pluie inférieur à 30 %, vent inférieur à 20 km/h et température entre 12 et 28 °C. Le créneau avec le moins de pluie est retenu. Ce repère ne tient pas compte des UV ni de la qualité de l’air et ne constitue pas une alerte officielle.", map: "Explorer la carte météo" },
    en: { title: "Plan your next outing", intro: "Compare the next three-hour forecast windows.", best: "A window to consider", empty: "No daytime window meets these criteria in the next 24 hours.", rain: "Rain chance", wind: "Wind", why: "How this window is chosen", method: "From the next eight forecasts: daylight, rain chance below 30%, wind below 20 km/h and temperature between 12 and 28°C. The window with the lowest rain chance is selected. This guide does not account for UV or air quality and is not an official alert.", map: "Explore the weather map" },
    ar: { title: "خطط لخروجك القادم", intro: "قارن فترات التوقعات القادمة بفواصل ثلاث ساعات.", best: "فترة مقترحة", empty: "لا توجد فترة نهارية تستوفي هذه المعايير خلال الـ24 ساعة القادمة.", rain: "احتمال المطر", wind: "الرياح", why: "كيف نختار هذه الفترة", method: "من التوقعات الثمانية القادمة: نهار، احتمال مطر أقل من 30٪، رياح أقل من 20 كم/س وحرارة بين 12 و28 درجة. نختار الفترة الأقل احتمالاً للمطر. لا يشمل هذا المؤشر الأشعة فوق البنفسجية أو جودة الهواء وليس تحذيراً رسمياً.", map: "استكشف خريطة الطقس" },
  }[locale];
  const candidate = slots.slice(0, 8).filter(slot => slot.weather[0]?.icon.endsWith("d") && slot.pop !== undefined && slot.pop < .3 && slot.wind.speed * 3.6 < 20 && slot.main.temp >= 12 && slot.main.temp <= 28).sort((a, b) => a.pop! - b.pop!)[0];
  return <section style={{ padding: "1.5rem", marginBottom: "1.5rem", border: "1px solid var(--color-border)", borderRadius: "var(--radius-lg)", background: "var(--color-surface)" }}>
    <h2 style={{ fontSize: "1.2rem", marginBottom: ".5rem" }}>{copy.title}</h2>
    <p style={{ color: "var(--color-text-muted)" }}>{copy.intro}</p>
    {candidate ? <p style={{ margin: "1rem 0", fontSize: "1.1rem", fontVariantNumeric: "tabular-nums" }}><strong>{copy.best}: {new Date((candidate.dt + offset) * 1000).toISOString().slice(11, 16)}</strong> · {formatTemp(candidate.main.temp)} · {copy.rain} {Math.round(candidate.pop! * 100)}% · {copy.wind} {Math.round(candidate.wind.speed * 3.6)} km/h</p> : <p style={{ margin: "1rem 0" }}>{copy.empty}</p>}
    <details><summary style={{ cursor: "pointer", fontWeight: 600 }}>{copy.why}</summary><p style={{ marginTop: ".75rem", lineHeight: 1.7 }}>{copy.method}</p></details>
    <a href={`/${locale}/radar`} style={{ display: "inline-block", marginTop: "1rem", color: "var(--color-primary)" }}>{copy.map} →</a>
  </section>;
}
