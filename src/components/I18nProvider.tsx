"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";

export type Locale = "en" | "fr" | "es" | "ar";

type I18nValue = {
  locale: Locale;
  setLocale: (locale: Locale) => void;
  languageName: string;
};

const I18nContext = createContext<I18nValue | null>(null);
const storageKey = "hlc-language";

const dictionaries: Record<Exclude<Locale, "en">, Record<string, string>> = {
  fr: {
    "Stay": "Séjourner", "Experience": "Expériences", "Gather": "Événements", "Our story": "Notre histoire", "Smart stay": "Séjour intelligent", "Contact": "Contact",
    "Book your stay": "Réserver votre séjour", "Accommodation": "Hébergement", "Your room, your retreat.": "Votre chambre, votre refuge.",
    "Discover four distinctive categories, from refined executive comfort to our signature penthouse.": "Découvrez quatre catégories uniques, du confort Executive raffiné à notre penthouse emblématique.",
    "At the hotel": "À l’hôtel", "Every hour, considered.": "Chaque instant est pensé.", "Dine, restore, swim or simply slow down.": "Dînez, ressourcez-vous, nagez ou prenez simplement votre temps.",
    "Meet & celebrate": "Réunions et célébrations", "Moments made memorable.": "Des moments inoubliables.", "Conferences": "Conférences", "Weddings": "Mariages",
    "Private Dining": "Dîner privé", "Request a proposal": "Demander une proposition", "Welcome to Arua, Uganda": "Bienvenue à Arua, Ouganda",
    "Where every stay": "Où chaque séjour", "feels confidential.": "reste confidentiel.", "An elevated retreat where warm Ugandan hospitality meets quiet luxury, ten minutes from the heart of Arua City.": "Un refuge d’exception où l’hospitalité ougandaise rencontre un luxe discret, à dix minutes du centre d’Arua.",
    "Reserve your escape": "Réserver votre escapade", "Discover our story": "Découvrir notre histoire", "Pakwach Road, Arua": "Route de Pakwach, Arua",
    "Open 24 hours": "Ouvert 24h/24", "Luxury, made personal": "Un luxe personnalisé", "Explore": "Explorer", "Check in": "Arrivée", "Check out": "Départ",
    "Choose date": "Choisir une date", "Guests": "Voyageurs", "2 guests, 1 room": "2 voyageurs, 1 chambre", "Check availability": "Voir les disponibilités",
    "A private world of comfort": "Un univers privé de confort", "Luxury that feels": "Un luxe qui semble", "like it knows you.": "vous connaître.",
    "Hotel Le' Confidentiel is a refined sanctuary in Eruba, along Pakwach Road. Close to Arua City and the Democratic Republic of Congo border, it brings together spacious accommodation, attentive service and every modern comfort.": "Hotel Le' Confidentiel est un havre raffiné à Eruba, sur la route de Pakwach. Proche d’Arua et de la frontière congolaise, il réunit chambres spacieuses, service attentionné et confort moderne.",
    "From continental breakfast and high-speed Wi-Fi to a fully equipped health club, each detail is designed to make your stay effortless.": "Du petit-déjeuner continental au Wi-Fi haut débit et au club de remise en forme, chaque détail rend votre séjour fluide.",
    "Your secret sanctuary": "Votre sanctuaire secret", "Explore the hotel": "Découvrir l’hôtel", "Suites & rooms": "Suites et chambres", "Rest, beautifully.": "Reposez-vous avec élégance.",
    "The signature stay": "Le séjour emblématique", "Grand & exclusive": "Grandiose et exclusif", "Refined comfort": "Confort raffiné", "Space to unwind": "De l’espace pour souffler",
    "Penthouse": "Penthouse", "Presidential Suite": "Suite Présidentielle", "Executive Suite": "Suite Executive", "Double Deluxe": "Double Deluxe", "per night": "par nuit",
    "More than a stay": "Plus qu’un séjour", "Make yourself at home.": "Faites comme chez vous.", "Then go beyond.": "Puis allez plus loin.",
    "24/7 Fine Dining": "Gastronomie 24h/24", "Poolside Serenity": "Sérénité au bord de la piscine", "Meet & Celebrate": "Réunir et célébrer", "Health Club": "Club de remise en forme",
    "Discover more": "En savoir plus", "Unforgettable occasions": "Des occasions inoubliables", "Your moment.": "Votre moment.", "Our masterpiece.": "Notre chef-d’œuvre.",
    "Plan your event": "Organiser votre événement", "A smarter way to stay": "Une façon plus intelligente de séjourner", "Hospitality,": "L’hospitalité,", "one step ahead.": "toujours en avance.",
    "AI Concierge": "Concierge IA", "Digital Check-in": "Enregistrement numérique", "WhatsApp Service": "Service WhatsApp", "Stay Preferences": "Préférences de séjour",
    "Inclusive viewing": "Affichage inclusif", "Personalise this page for more comfortable reading.": "Personnalisez cette page pour une lecture plus confortable.",
    "Larger text": "Texte agrandi", "High contrast": "Contraste élevé", "Reset preferences": "Réinitialiser", "On": "Activé", "Off": "Désactivé",
    "Sign in": "Se connecter", "Email address": "Adresse e-mail", "Password": "Mot de passe", "Enter your portal": "Accéder au portail",
    "Return to hotel": "Retour à l’hôtel", "GUEST & TEAM PORTAL": "PORTAIL CLIENTS ET ÉQUIPE", "Use your registered email to continue.": "Utilisez votre adresse e-mail enregistrée.",
    "Need assistance?": "Besoin d’aide ?", "Contact reservations": "Contacter les réservations", "Sign out": "Se déconnecter",
    "Command centre": "Centre de commande", "Digital check-in": "Enregistrement numérique", "Dining": "Restauration", "Payments": "Paiements", "AI concierge": "Concierge IA", "Executive analytics": "Analyses exécutives", "Room inventory": "Inventaire des chambres", "Events": "Événements", "Housekeeping": "Entretien", "Maintenance": "Maintenance", "Airport shuttle": "Navette aéroport", "Guest feedback": "Avis des clients", "Profile & security": "Profil et sécurité", "Hotel website": "Site de l’hôtel", "Accounts & access": "Comptes et accès", "Platform control": "Contrôle de la plateforme",
    "Overview": "Vue d’ensemble", "Reservations": "Réservations", "Digital check-in": "Enregistrement numérique", "Dining orders": "Commandes restauration", "Concierge": "Concierge", "Hotel operations": "Opérations de l’hôtel"
  },
  es: {
    "Stay": "Alojamiento", "Experience": "Experiencias", "Gather": "Eventos", "Our story": "Nuestra historia", "Smart stay": "Estancia inteligente", "Contact": "Contacto",
    "Book your stay": "Reserva tu estancia", "Accommodation": "Alojamiento", "Your room, your retreat.": "Tu habitación, tu refugio.",
    "Discover four distinctive categories, from refined executive comfort to our signature penthouse.": "Descubre cuatro categorías únicas, desde el refinado confort Executive hasta nuestro penthouse emblemático.",
    "At the hotel": "En el hotel", "Every hour, considered.": "Cada momento, cuidado.", "Dine, restore, swim or simply slow down.": "Cena, recupérate, nada o simplemente baja el ritmo.",
    "Meet & celebrate": "Reuniones y celebraciones", "Moments made memorable.": "Momentos inolvidables.", "Conferences": "Conferencias", "Weddings": "Bodas",
    "Private Dining": "Cena privada", "Request a proposal": "Solicitar propuesta", "Welcome to Arua, Uganda": "Bienvenido a Arua, Uganda",
    "Where every stay": "Donde cada estancia", "feels confidential.": "se siente confidencial.", "An elevated retreat where warm Ugandan hospitality meets quiet luxury, ten minutes from the heart of Arua City.": "Un refugio excepcional donde la cálida hospitalidad ugandesa se une al lujo sereno, a diez minutos del centro de Arua.",
    "Reserve your escape": "Reserva tu escapada", "Discover our story": "Descubre nuestra historia", "Pakwach Road, Arua": "Carretera de Pakwach, Arua",
    "Open 24 hours": "Abierto 24 horas", "Luxury, made personal": "Lujo hecho personal", "Explore": "Explorar", "Check in": "Llegada", "Check out": "Salida",
    "Choose date": "Elegir fecha", "Guests": "Huéspedes", "2 guests, 1 room": "2 huéspedes, 1 habitación", "Check availability": "Ver disponibilidad",
    "A private world of comfort": "Un mundo privado de confort", "Luxury that feels": "Un lujo que parece", "like it knows you.": "conocerte.",
    "Hotel Le' Confidentiel is a refined sanctuary in Eruba, along Pakwach Road. Close to Arua City and the Democratic Republic of Congo border, it brings together spacious accommodation, attentive service and every modern comfort.": "Hotel Le' Confidentiel es un refinado santuario en Eruba, junto a la carretera de Pakwach. Cerca de Arua y de la frontera congoleña, reúne amplias habitaciones, servicio atento y confort moderno.",
    "From continental breakfast and high-speed Wi-Fi to a fully equipped health club, each detail is designed to make your stay effortless.": "Desde el desayuno continental y Wi-Fi de alta velocidad hasta un gimnasio completo, cada detalle facilita tu estancia.",
    "Your secret sanctuary": "Tu santuario secreto", "Explore the hotel": "Explora el hotel", "Suites & rooms": "Suites y habitaciones", "Rest, beautifully.": "Descansa con elegancia.",
    "The signature stay": "La estancia emblemática", "Grand & exclusive": "Grandiosa y exclusiva", "Refined comfort": "Confort refinado", "Space to unwind": "Espacio para relajarte",
    "Presidential Suite": "Suite Presidencial", "Executive Suite": "Suite Ejecutiva", "per night": "por noche", "More than a stay": "Más que una estancia",
    "Make yourself at home.": "Siéntete como en casa.", "Then go beyond.": "Y ve más allá.", "24/7 Fine Dining": "Alta cocina 24/7", "Poolside Serenity": "Serenidad junto a la piscina",
    "Meet & Celebrate": "Reunirse y celebrar", "Health Club": "Club de bienestar", "Discover more": "Descubre más", "Unforgettable occasions": "Ocasiones inolvidables",
    "Your moment.": "Tu momento.", "Our masterpiece.": "Nuestra obra maestra.", "Plan your event": "Planifica tu evento", "A smarter way to stay": "Una forma más inteligente de alojarse",
    "Hospitality,": "Hospitalidad,", "one step ahead.": "un paso adelante.", "AI Concierge": "Conserje IA", "Digital Check-in": "Registro digital",
    "WhatsApp Service": "Servicio WhatsApp", "Stay Preferences": "Preferencias de estancia", "Inclusive viewing": "Visualización inclusiva",
    "Personalise this page for more comfortable reading.": "Personaliza esta página para una lectura más cómoda.", "Larger text": "Texto más grande", "High contrast": "Alto contraste",
    "Reset preferences": "Restablecer", "On": "Activado", "Off": "Desactivado", "Sign in": "Iniciar sesión", "Email address": "Correo electrónico", "Password": "Contraseña",
    "Enter your portal": "Entrar al portal", "Return to hotel": "Volver al hotel", "GUEST & TEAM PORTAL": "PORTAL DE HUÉSPEDES Y EQUIPO",
    "Use your registered email to continue.": "Usa tu correo registrado para continuar.", "Need assistance?": "¿Necesitas ayuda?", "Contact reservations": "Contactar reservas",
    "Sign out": "Cerrar sesión", "Overview": "Resumen", "Reservations": "Reservas", "Dining orders": "Pedidos de restaurante", "Concierge": "Conserje", "Hotel operations": "Operaciones del hotel",
    "Command centre": "Centro de control", "Digital check-in": "Registro digital", "Dining": "Restaurante", "Payments": "Pagos", "AI concierge": "Conserje IA", "Executive analytics": "Análisis ejecutivo", "Room inventory": "Inventario de habitaciones", "Events": "Eventos", "Housekeeping": "Limpieza", "Maintenance": "Mantenimiento", "Airport shuttle": "Traslado al aeropuerto", "Guest feedback": "Opiniones de huéspedes", "Profile & security": "Perfil y seguridad", "Hotel website": "Sitio web del hotel", "Accounts & access": "Cuentas y acceso", "Platform control": "Control de plataforma"
  },
  ar: {
    "Stay": "الإقامة", "Experience": "التجارب", "Gather": "المناسبات", "Our story": "قصتنا", "Smart stay": "الإقامة الذكية", "Contact": "اتصل بنا",
    "Book your stay": "احجز إقامتك", "Accommodation": "الإقامة", "Your room, your retreat.": "غرفتك، ملاذك الخاص.",
    "Discover four distinctive categories, from refined executive comfort to our signature penthouse.": "اكتشف أربع فئات مميزة، من الراحة التنفيذية الراقية إلى البنتهاوس الفاخر.",
    "At the hotel": "في الفندق", "Every hour, considered.": "كل لحظة مصممة بعناية.", "Dine, restore, swim or simply slow down.": "تناول الطعام، استعد نشاطك، اسبح أو استمتع بالهدوء.",
    "Meet & celebrate": "اجتماعات واحتفالات", "Moments made memorable.": "لحظات لا تُنسى.", "Conferences": "المؤتمرات", "Weddings": "حفلات الزفاف",
    "Private Dining": "عشاء خاص", "Request a proposal": "اطلب عرضاً", "Welcome to Arua, Uganda": "مرحباً بكم في أروا، أوغندا",
    "Where every stay": "حيث كل إقامة", "feels confidential.": "تمنحك الخصوصية.", "An elevated retreat where warm Ugandan hospitality meets quiet luxury, ten minutes from the heart of Arua City.": "ملاذ راقٍ يجمع بين دفء الضيافة الأوغندية والفخامة الهادئة، على بعد عشر دقائق من قلب مدينة أروا.",
    "Reserve your escape": "احجز ملاذك", "Discover our story": "اكتشف قصتنا", "Pakwach Road, Arua": "طريق باكواتش، أروا", "Open 24 hours": "مفتوح 24 ساعة",
    "Luxury, made personal": "فخامة مصممة لك", "Explore": "استكشف", "Check in": "تسجيل الوصول", "Check out": "تسجيل المغادرة", "Choose date": "اختر التاريخ",
    "Guests": "الضيوف", "2 guests, 1 room": "ضيفان، غرفة واحدة", "Check availability": "تحقق من التوفر", "A private world of comfort": "عالم خاص من الراحة",
    "Luxury that feels": "فخامة تشعر", "like it knows you.": "بأنها تعرفك.", "Your secret sanctuary": "ملاذك السري", "Explore the hotel": "استكشف الفندق",
    "Suites & rooms": "الأجنحة والغرف", "Rest, beautifully.": "استرح بأناقة.", "The signature stay": "الإقامة المميزة", "Grand & exclusive": "فخمة وحصرية",
    "Refined comfort": "راحة راقية", "Space to unwind": "مساحة للاسترخاء", "Presidential Suite": "الجناح الرئاسي", "Executive Suite": "الجناح التنفيذي", "per night": "لليلة",
    "More than a stay": "أكثر من إقامة", "Make yourself at home.": "اشعر وكأنك في بيتك.", "Then go beyond.": "ثم اكتشف المزيد.", "24/7 Fine Dining": "مطعم راقٍ على مدار الساعة",
    "Poolside Serenity": "هدوء بجانب المسبح", "Meet & Celebrate": "اجتمع واحتفل", "Health Club": "النادي الصحي", "Discover more": "اكتشف المزيد",
    "Unforgettable occasions": "مناسبات لا تُنسى", "Your moment.": "لحظتك.", "Our masterpiece.": "تحفتنا.", "Plan your event": "خطط لمناسبتك",
    "A smarter way to stay": "طريقة أذكى للإقامة", "Hospitality,": "ضيافة،", "one step ahead.": "تسبق توقعاتك.", "AI Concierge": "خدمة الكونسيرج الذكية",
    "Digital Check-in": "تسجيل الوصول الرقمي", "WhatsApp Service": "خدمة واتساب", "Stay Preferences": "تفضيلات الإقامة", "Inclusive viewing": "عرض شامل",
    "Personalise this page for more comfortable reading.": "خصص هذه الصفحة لقراءة أكثر راحة.", "Larger text": "نص أكبر", "High contrast": "تباين عالٍ",
    "Reset preferences": "إعادة الضبط", "On": "مفعّل", "Off": "متوقف", "Sign in": "تسجيل الدخول", "Email address": "البريد الإلكتروني", "Password": "كلمة المرور",
    "Enter your portal": "الدخول إلى البوابة", "Return to hotel": "العودة إلى الفندق", "GUEST & TEAM PORTAL": "بوابة الضيوف والفريق",
    "Use your registered email to continue.": "استخدم بريدك الإلكتروني المسجل للمتابعة.", "Need assistance?": "هل تحتاج إلى مساعدة؟", "Contact reservations": "اتصل بالحجوزات",
    "Sign out": "تسجيل الخروج", "Overview": "نظرة عامة", "Reservations": "الحجوزات", "Dining orders": "طلبات الطعام", "Concierge": "الكونسيرج", "Hotel operations": "عمليات الفندق",
    "Command centre": "مركز القيادة", "Digital check-in": "تسجيل الوصول الرقمي", "Dining": "المطعم", "Payments": "المدفوعات", "AI concierge": "الكونسيرج الذكي", "Executive analytics": "التحليلات التنفيذية", "Room inventory": "مخزون الغرف", "Events": "الفعاليات", "Housekeeping": "خدمة الغرف", "Maintenance": "الصيانة", "Airport shuttle": "نقل المطار", "Guest feedback": "آراء الضيوف", "Profile & security": "الملف والأمان", "Hotel website": "موقع الفندق", "Accounts & access": "الحسابات والوصول", "Platform control": "التحكم بالمنصة"
  }
};

const originals = new WeakMap<Text, string>();

function translateDocument(locale: Locale) {
  const dictionary = locale === "en" ? {} : dictionaries[locale];
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  let node = walker.nextNode() as Text | null;
  while (node) {
    const parent = node.parentElement;
    if (parent && !["SCRIPT", "STYLE", "NOSCRIPT"].includes(parent.tagName)) {
      const original = originals.get(node) ?? node.data;
      originals.set(node, original);
      const trimmed = original.trim();
      const translated = dictionary[trimmed];
      node.data = translated ? original.replace(trimmed, translated) : original;
    }
    node = walker.nextNode() as Text | null;
  }
}

export function I18nProvider({ children }: { children: React.ReactNode }) {
  const [locale, updateLocale] = useState<Locale>("en");
  useEffect(() => {
    const saved = localStorage.getItem(storageKey) as Locale | null;
    // Restore the visitor's explicit preference after hydration.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    if (saved && ["en", "fr", "es", "ar"].includes(saved)) updateLocale(saved);
  }, []);
  useEffect(() => {
    document.documentElement.lang = locale;
    document.documentElement.dir = locale === "ar" ? "rtl" : "ltr";
    localStorage.setItem(storageKey, locale);
    translateDocument(locale);
    const observer = new MutationObserver(() => translateDocument(locale));
    observer.observe(document.body, { childList: true, subtree: true });
    return () => observer.disconnect();
  }, [locale]);
  const setLocale = useCallback((value: Locale) => updateLocale(value), []);
  const value = useMemo(() => ({ locale, setLocale, languageName: { en: "English", fr: "Français", es: "Español", ar: "العربية" }[locale] }), [locale, setLocale]);
  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}

export function useI18n() {
  const context = useContext(I18nContext);
  if (!context) throw new Error("useI18n must be used within I18nProvider");
  return context;
}
