// Marks every page as a concept demo for a fictional business.
import brief from "@/brief.json";

const TEXT: Record<string, { banner: string; note: string }> = {
  en: {
    banner: "Concept demo. {name} is a fictional business.",
    note: "Concept demo by Hatem Mohamed. {name} is fictional, and the contact details and ratings are samples.",
  },
  ar: {
    banner: "تصميم تجريبي. {name} نشاط خيالي.",
    note: "تصميم تجريبي من إعداد حاتم محمد. {name} نشاط خيالي، وبيانات التواصل والتقييمات أمثلة.",
  },
  es: {
    banner: "Demo de concepto. {name} es un negocio ficticio.",
    note: "Demo de concepto de Hatem Mohamed. {name} es un negocio ficticio y los datos de contacto y las valoraciones son ejemplos.",
  },
};

const langs = (): string[] =>
  [brief.languages.primary, brief.languages.secondary].filter(Boolean) as string[];

const fill = (s: string) => s.replace("{name}", brief.name);

export function DemoBanner() {
  return (
    <div
      data-demo-banner
      role="note"
      className="w-full bg-[#111] px-4 py-2 text-center text-[13px] leading-snug text-white"
    >
      {langs().map((l) => (
        <p key={l} lang={l} dir={l === "ar" ? "rtl" : "ltr"}>
          {fill((TEXT[l] ?? TEXT.en).banner)}
        </p>
      ))}
    </div>
  );
}

export function DemoFooterNote() {
  return (
    <div data-demo-note className="bg-[#111] px-4 py-5 text-center text-[13px] leading-relaxed text-neutral-200">
      {langs().map((l) => (
        <p key={l} lang={l} dir={l === "ar" ? "rtl" : "ltr"} className="mx-auto max-w-3xl">
          {fill((TEXT[l] ?? TEXT.en).note)}
        </p>
      ))}
    </div>
  );
}
