"use client";

import { useState } from "react";
import { useLanguage } from "@/app/lib/LanguageContext";

export default function ForecastActions({ city, temperature, description }: { city: string; temperature: number; description: string }) {
  const { locale, formatTemp } = useLanguage();
  const [status, setStatus] = useState("");
  const copy = {
    fr: { share: "Partager la météo", copied: "Lien copié", error: "Le partage est indisponible. Copiez l'adresse de cette page." },
    en: { share: "Share weather", copied: "Link copied", error: "Sharing is unavailable. Copy this page's address." },
    ar: { share: "مشاركة الطقس", copied: "تم نسخ الرابط", error: "المشاركة غير متاحة. انسخ عنوان هذه الصفحة." },
  }[locale];
  async function share() {
    const data = { title: `${city} · MeteoAuMaroc`, text: `${city} · ${formatTemp(temperature)} · ${description}`, url: window.location.href };
    try {
      if (navigator.share) await navigator.share(data);
      else { await navigator.clipboard.writeText(data.url); setStatus(copy.copied); }
    } catch (error) {
      if (!(error instanceof DOMException && error.name === "AbortError")) setStatus(copy.error);
    }
  }
  return <div style={{ marginBottom: "1rem", display: "flex", alignItems: "center", flexWrap: "wrap", gap: "1rem" }}>
    <button type="button" className="btn btn-outline" onClick={share}>{copy.share}</button>
    <span role="status">{status}</span>
  </div>;
}
