"use client";

import { Check, ChevronDown, Globe2 } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { Locale, useI18n } from "./I18nProvider";

const languages: { code: Locale; label: string; native: string }[] = [
  { code: "en", label: "English", native: "English" },
  { code: "fr", label: "French", native: "Français" },
  { code: "es", label: "Spanish", native: "Español" },
  { code: "ar", label: "Arabic", native: "العربية" },
];

export function LanguageSelector() {
  const { locale, setLocale } = useI18n();
  const [open, setOpen] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const close = (event: MouseEvent) => { if (!root.current?.contains(event.target as Node)) setOpen(false); };
    document.addEventListener("mousedown", close);
    return () => document.removeEventListener("mousedown", close);
  }, []);
  function chooseLanguage(code: Locale) {
    if (code === locale) { setOpen(false); return; }
    document.documentElement.classList.add("locale-changing");
    setOpen(false);
    window.setTimeout(() => {
      setLocale(code);
      window.setTimeout(() => document.documentElement.classList.remove("locale-changing"), 260);
    }, 140);
  }
  return <div className="language-selector" ref={root}>
    <button className="language" onClick={() => setOpen(!open)} aria-haspopup="listbox" aria-expanded={open} aria-label="Select language"><Globe2 size={17} /><span className="language-code">{locale.toUpperCase()}</span><ChevronDown size={14} /></button>
    {open && <div className="language-menu" role="listbox" aria-label="Languages">
      <small>SELECT LANGUAGE</small>
      {languages.map(language => <button key={language.code} role="option" aria-selected={locale === language.code} onClick={() => chooseLanguage(language.code)}>
        <span><strong>{language.native}</strong><small>{language.label}</small></span>{locale === language.code && <Check />}
      </button>)}
    </div>}
  </div>;
}
