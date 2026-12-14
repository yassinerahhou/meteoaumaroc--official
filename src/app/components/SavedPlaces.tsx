"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { MOROCCAN_CITIES } from "@/app/lib/cities";
import { useLanguage } from "@/app/lib/LanguageContext";

const STORAGE_KEY = "meteo-saved-cities";
const EVENT_NAME = "meteo-saved-cities-change";

function readPlaces(): string[] {
  try {
    const value: unknown = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
    return Array.isArray(value)
      ? Array.from(new Set(value.filter((slug): slug is string => typeof slug === "string" && MOROCCAN_CITIES.some(city => city.slug === slug)))).slice(0, 12)
      : [];
  } catch { return []; }
}

export default function SavedPlaces({ slug }: { slug?: string }) {
  const { locale } = useLanguage();
  const [places, setPlaces] = useState<string[]>([]);
  const [message, setMessage] = useState("");
  const copy = {
    fr: { title: "Vos villes", save: "Enregistrer cette ville", remove: "Retirer des favoris", empty: "Enregistrez une ville depuis sa page météo pour la retrouver ici.", error: "Votre navigateur ne permet pas d'enregistrer ce choix.", limit: "Vous pouvez enregistrer jusqu'à 12 villes." },
    en: { title: "Your places", save: "Save this city", remove: "Remove saved city", empty: "Save a city from its weather page to find it here.", error: "Your browser could not save this choice.", limit: "You can save up to 12 cities." },
    ar: { title: "مدنك", save: "حفظ هذه المدينة", remove: "إزالة من المفضلة", empty: "احفظ مدينة من صفحة طقسها للعثور عليها هنا.", error: "تعذر حفظ هذا الاختيار في المتصفح.", limit: "يمكنك حفظ 12 مدينة كحد أقصى." },
  }[locale];

  useEffect(() => {
    const sync = () => setPlaces(readPlaces());
    sync();
    window.addEventListener("storage", sync);
    window.addEventListener(EVENT_NAME, sync);
    return () => {
      window.removeEventListener("storage", sync);
      window.removeEventListener(EVENT_NAME, sync);
    };
  }, []);

  function toggle() {
    if (!slug) return;
    const current = readPlaces();
    if (!current.includes(slug) && current.length >= 12) { setMessage(copy.limit); return; }
    const next = current.includes(slug) ? current.filter(value => value !== slug) : [...current, slug];
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      window.dispatchEvent(new Event(EVENT_NAME));
      setMessage("");
    } catch { setMessage(copy.error); }
  }

  return <section aria-label={copy.title} style={{ padding: "1rem 0", fontVariantNumeric: "tabular-nums" }}>
    <div style={{ display: "flex", alignItems: "center", gap: ".75rem", flexWrap: "wrap" }}>
      <strong>{copy.title}</strong>
      {places.map(value => {
        const city = MOROCCAN_CITIES.find(city => city.slug === value)!;
        return <Link key={value} href={`/${locale}/cities/${value}`} className="btn btn-outline" style={{ padding: ".45rem .75rem" }}>{locale === "ar" ? city.nameAr || city.name : city.name}</Link>;
      })}
      {slug && <button type="button" onClick={toggle} aria-pressed={places.includes(slug)} className="btn btn-outline">{places.includes(slug) ? copy.remove : copy.save}</button>}
    </div>
    {!places.length && !slug && <p style={{ color: "var(--color-text-muted)", marginTop: ".5rem" }}>{copy.empty}</p>}
    <p role="status">{message}</p>
  </section>;
}
