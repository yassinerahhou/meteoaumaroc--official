import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/app/components/Breadcrumb";

interface Props {
  params: { locale: string };
}

export function generateMetadata({ params }: Props): Metadata {
  const isAr = params.locale === "ar";
  const isEn = params.locale === "en";
  
  return {
    title: isAr ? "سياسة الخصوصية – MeteoAuMaroc" : isEn ? "Privacy Policy – MeteoAuMaroc" : "Politique de Confidentialité – MeteoAuMaroc",
    description: isAr 
      ? "سياسة الخصوصية لـ MeteoAuMaroc.com: كيف نجمع ونستخدم ونحمي بياناتك الشخصية." 
      : isEn ? "Privacy policy of MeteoAuMaroc.com: how we collect, use and protect your personal data." : "Politique de confidentialité de MeteoAuMaroc.com : comment nous collectons, utilisons et protégeons vos données personnelles.",
    alternates: { canonical: `https://www.meteoaumaroc.com/${params.locale}/pages/privacy` },
    robots: { index: true, follow: true },
  };
}

const SECTIONS_CONTENT: Record<string, LegalSection[]> = {
  fr: [
    { title: "1. Consentement", content: "En utilisant MeteoAuMaroc.com, vous acceptez la présente politique de confidentialité. Si vous n'êtes pas d'accord avec ses termes, veuillez cesser d'utiliser notre site." },
    { title: "2. Informations collectées", content: "Nous collectons des informations que vous nous fournissez directement (via le formulaire de contact : nom, e-mail, message). Nous ne demandons jamais de données sensibles (mots de passe, données bancaires, etc.)." },
    { title: "3. Utilisation des informations", items: ["Répondre à vos messages et questions", "Mémoriser vos préférences sur cet appareil", "Mesurer l'audience avec Google Analytics après votre accord", "Charger des annonces Google seulement après activation et selon votre choix de consentement"] },
    { title: "4. Fichiers journaux", content: "L'hébergeur peut enregistrer les requêtes HTTP, notamment l'adresse IP, le navigateur, la page consultée et l'heure. Une adresse IP peut constituer une donnée personnelle ; nous ne la présentons pas comme anonyme." },
    { title: "5. Cookies et stockage local", content: "Le site stocke votre choix de consentement et certaines préférences (thème, unité de température, villes récentes) dans votre navigateur. Google Analytics ne se charge qu'après votre accord ; AdSense est actuellement désactivé. Vous pouvez modifier votre choix avec le lien Paramètres de confidentialité en bas de page." },
    { title: "6. Publicité Google", content: "Le site prépare une demande d'approbation AdSense. Si des annonces Google sont activées après approbation, leur chargement dépendra de votre choix dans la bannière de consentement. Vous pouvez modifier ce choix depuis les paramètres de confidentialité du site." },
    { title: "7. Vos droits (RGPD)", items: ["Droit d'accès à vos données personnelles", "Droit de rectification des données incorrectes", "Droit à l'effacement (droit à l'oubli)", "Droit à la portabilité des données", "Droit de limiter le traitement"], suffix: "Pour exercer ces droits, contactez-nous via notre page Contact." },
    { title: "8. Formulaire de contact", content: "Lorsque vous envoyez un message, votre nom, votre adresse e-mail et votre texte sont transmis à EmailJS pour acheminer le message au responsable du site. N'envoyez pas d'informations sensibles dans ce formulaire. Le site ne propose pas actuellement de liste d'abonnement à une newsletter." },
  ],
  ar: [
    { title: "1. الموافقة", content: "باستخدامك لـ MeteoAuMaroc.com، فإنك توافق على سياسة الخصوصية هذه. إذا كنت لا توافق على شروطها، يرجى التوقف عن استخدام موقعنا." },
    { title: "2. المعلومات التي نجمعها", content: "نحن نجمع المعلومات التي تقدمها لنا مباشرة (عبر نموذج الاتصال: الاسم، البريد الإلكتروني، الرسالة). نحن لا نطلب أبداً بيانات حساسة (كلمات المرور، البيانات المصرفية، إلخ)." },
    { title: "3. استخدام المعلومات", items: ["الرد على رسائلك وأسئلتك", "حفظ تفضيلاتك على هذا الجهاز", "قياس الجمهور عبر Google Analytics بعد موافقتك", "تحميل إعلانات Google بعد تفعيلها ووفق اختيارك للموافقة"] },
    { title: "4. ملفات السجل", content: "قد يسجل مزود الاستضافة طلبات HTTP، بما فيها عنوان IP والمتصفح والصفحة والوقت. قد يكون عنوان IP بيانات شخصية، ولا نعتبره مجهول الهوية." },
    { title: "5. ملفات تعريف الارتباط والتخزين المحلي", content: "يحفظ الموقع اختيار الموافقة وبعض التفضيلات (المظهر، وحدة الحرارة، والمدن الأخيرة) في المتصفح. لا تُحمّل Google Analytics إلا بعد موافقتك، وAdSense معطلة حالياً. يمكنك تغيير اختيارك من رابط إعدادات الخصوصية أسفل الصفحة." },
    { title: "6. إعلانات Google", content: "الموقع في مرحلة طلب الموافقة على AdSense. إذا تم تفعيل إعلانات Google بعد الموافقة، فسيعتمد تحميلها على اختيارك في نافذة الموافقة. يمكنك تغيير اختيارك من إعدادات الخصوصية في الموقع." },
    { title: "7. حقوقك", items: ["حق الوصول إلى بياناتك الشخصية", "حق تصحيح البيانات غير الصحيحة", "حق الحذف (الحق في النسيان)", "حق نقل البيانات", "حق تقييد المعالجة"], suffix: "لممارسة هذه الحقوق، اتصل بنا عبر صفحة اتصل بنا." },
    { title: "8. نموذج الاتصال", content: "عند إرسال رسالة، يُنقل الاسم والبريد الإلكتروني والنص إلى EmailJS لإيصالها إلى مسؤول الموقع. لا ترسل معلومات حساسة في النموذج. لا يوفر الموقع حالياً قائمة اشتراك في نشرة بريدية." },
  ],
  en: [
    { title: "1. Consent", content: "By using MeteoAuMaroc.com, you agree to this privacy policy. If you do not agree with its terms, please stop using our site." },
    { title: "2. Information Collected", content: "We collect information you provide directly to us (via the contact form: name, email, message). We never ask for sensitive data (passwords, bank details, etc.)." },
    { title: "3. Use of Information", items: ["Respond to your messages and questions", "Remember preferences on this device", "Measure traffic with Google Analytics after your consent", "Load Google ads only after activation and according to your consent choice"] },
    { title: "4. Log Files", content: "The hosting provider may record HTTP requests, including IP address, browser, page and time. An IP address can be personal data; we do not describe it as anonymous." },
    { title: "5. Cookies and local storage", content: "The site stores your consent choice and some preferences (theme, temperature unit, recent cities) in your browser. Google Analytics loads only after you accept; AdSense is currently disabled. You can change your choice using the Privacy settings link in the footer." },
    { title: "6. Google advertising", content: "The site is seeking AdSense approval. If Google ads are enabled after approval, their loading will depend on your choice in the consent banner. You can change that choice in the site's privacy settings." },
    { title: "7. Your Rights", items: ["Right of access to your personal data", "Right to rectify incorrect data", "Right to erasure (right to be forgotten)", "Right to data portability", "Right to limit processing"], suffix: "To exercise these rights, contact us via our Contact page." },
    { title: "8. Contact form", content: "When you send a message, your name, email address and message are sent to EmailJS for delivery to the site operator. Do not include sensitive information in the form. The site does not currently maintain an email newsletter subscription list." },
  ]
};

interface LegalSection {
  title: string;
  content?: string;
  items?: string[];
  suffix?: string;
}

export default function PrivacyPage({ params }: Props) {
  const locale = params.locale as "fr" | "ar" | "en";
  const isAr = locale === "ar";
  const currentSections: LegalSection[] = SECTIONS_CONTENT[locale] || SECTIONS_CONTENT.fr;

  return (
    <div style={{ background: "var(--color-bg)", minHeight: "60vh" }}>
      {/* Hero */}
      <div style={{ background: "linear-gradient(135deg, #0c4a6e 0%, #0369a1 60%, #0ea5e9 100%)", padding: "2.5rem 0 3rem", position: "relative", overflow: "hidden" }}>
        <div className="container" style={{ position: "relative", zIndex: 1, textAlign: "center" }}>
          <h1 style={{ fontSize: "clamp(1.5rem, 3.5vw, 2.25rem)", fontWeight: 800, color: "#fff", marginBottom: "0.5rem", letterSpacing: "-0.03em" }}>
            {isAr ? "سياسة الخصوصية" : locale === "en" ? "Privacy Policy" : "Politique de Confidentialité"}
          </h1>
          <p style={{ color: "rgba(255,255,255,0.7)", fontSize: "0.9375rem" }}>
            {isAr ? "آخر تحديث: 14 ديسمبر 2026" : locale === "en" ? "Last updated: 14 December 2026" : "Dernière mise à jour : 14 décembre 2026"}
          </p>
        </div>
        <div style={{ position: "absolute", bottom: -1, left: 0, right: 0, lineHeight: 0 }} aria-hidden>
          <svg viewBox="0 0 1440 30" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none" style={{ display: "block", width: "100%", height: 30 }}>
            <path fill="var(--color-bg)" d="M0,18 C360,36 1080,0 1440,18 L1440,30 L0,30 Z" />
          </svg>
        </div>
      </div>

      <Breadcrumb current={isAr ? "الخصوصية" : locale === "en" ? "Privacy" : "Confidentialité"} />

      <div className="container" style={{ maxWidth: 760, paddingTop: "3rem", paddingBottom: "5rem" }}>
        <div style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>
          {currentSections.map((s) => (
            <div
              key={s.title}
              style={{
                background: "var(--color-surface)",
                border: "1px solid var(--color-border)",
                borderRadius: "var(--radius-md)",
                padding: "1.5rem",
              }}
            >
              <h2 style={{ fontSize: "1rem", fontWeight: 700, color: "var(--color-text)", marginBottom: "0.75rem" }}>
                {s.title}
              </h2>
              {s.content && (
                <p style={{ color: "var(--color-text-muted)", lineHeight: 1.8, fontSize: "0.9375rem", margin: 0 }}>
                  {s.content}
                </p>
              )}
              {s.items && (
                <ul style={{ margin: 0, paddingLeft: isAr ? 0 : "1.25rem", paddingRight: isAr ? "1.25rem" : 0, color: "var(--color-text-muted)", lineHeight: 1.8, fontSize: "0.9375rem" }}>
                  {s.items.map((item: string) => <li key={item}>{item}</li>)}
                </ul>
              )}
              {s.suffix && (
                <p style={{ color: "var(--color-text-muted)", lineHeight: 1.8, fontSize: "0.9375rem", marginTop: "0.75rem", marginBottom: 0 }}>
                  {s.suffix}
                </p>
              )}
            </div>
          ))}
        </div>

        <div style={{ textAlign: "center", marginTop: "3rem" }}>
          <Link href={`/${locale}/pages/contact`} className="btn btn-outline" style={{ display: "inline-flex" }}>
            {isAr ? "اتصل بنا بخصوص بياناتك" : locale === "en" ? "Contact us regarding your data" : "Nous contacter pour vos données"}
          </Link>
        </div>
      </div>
    </div>
  );
}
