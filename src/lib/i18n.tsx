import React, { createContext, useContext, useState, useEffect, ReactNode } from "react";

export type Language = "en" | "fr" | "rw";

interface I18nContextType {
  lang: Language;
  setLang: (lang: Language) => void;
  t: (keyPath: string, fallback?: string) => string;
}

const translations: Record<Language, Record<string, any>> = {
  en: {
    nav: {
      home: "Home",
      about: "About",
      karate: "Karate",
      athletes: "Athletes",
      clubs: "Clubs",
      coaches: "Coaches",
      officials: "Officials",
      competitions: "Competitions",
      rankings: "Rankings",
      grading: "Belt Grading",
      news: "News",
      media: "Media",
      documents: "Documents",
      contact: "Contact",
      login: "Login",
      register: "Register",
      dashboard: "Dashboard",
    },
    hero: {
      eyebrow: "Rwanda Karate Federation",
      title: "Building Rwanda's Next Generation of Karate Champions",
      subtitle: "Developing athletes, strengthening clubs and promoting karate excellence across Rwanda and beyond.",
      join: "Join Karate",
      competitions: "Upcoming Competitions",
    },
    stats: {
      athletes: "Registered Athletes",
      clubs: "Affiliated Clubs",
      coaches: "Certified Coaches",
      events: "Annual Events",
    },
    common: {
      search: "Search...",
      filter: "Filter",
      all: "All",
      viewMore: "View Details",
      register: "Register Now",
      download: "Download",
      preview: "Preview",
      submit: "Submit Application",
      close: "Close",
    },
  },
  fr: {
    nav: {
      home: "Accueil",
      about: "À propos",
      karate: "Karaté",
      athletes: "Athlètes",
      clubs: "Clubs",
      coaches: "Entraîneurs",
      officials: "Officiels",
      competitions: "Compétitions",
      rankings: "Classements",
      grading: "Passage de Grade",
      news: "Actualités",
      media: "Médias",
      documents: "Documents",
      contact: "Contact",
      login: "Connexion",
      register: "S'inscrire",
      dashboard: "Tableau de Bord",
    },
    hero: {
      eyebrow: "Fédération Rwandaise de Karaté",
      title: "Bâtir la Prochaine Génération de Champions de Karaté du Rwanda",
      subtitle: "Développer les athlètes, renforcer les clubs et promouvoir l'excellence du karaté au Rwanda.",
      join: "Rejoindre le Karaté",
      competitions: "Prochaines Compétitions",
    },
    stats: {
      athletes: "Athlètes Enregistrés",
      clubs: "Clubs Affiliés",
      coaches: "Entraîneurs Certifiés",
      events: "Événements Annuels",
    },
    common: {
      search: "Rechercher...",
      filter: "Filtrer",
      all: "Tous",
      viewMore: "Voir Détails",
      register: "S'inscrire Maintenant",
      download: "Télécharger",
      preview: "Aperçu",
      submit: "Soumettre",
      close: "Fermer",
    },
  },
  rw: {
    nav: {
      home: "Ahabanza",
      about: "Ibyerekeye",
      karate: "Karate",
      athletes: "Abakinnyi",
      clubs: "Amakipe",
      coaches: "Abatoza",
      officials: "Abasifuzi",
      competitions: "Amarushanwa",
      rankings: "Urutonde",
      grading: "Guhabwa Imikandara",
      news: "Amakuru",
      media: "Amafoto na Video",
      documents: "Inyandiko",
      contact: "Twandikire",
      login: "Injira",
      register: "Iyandikishe",
      dashboard: "Urubuga rw'Ubuyobozi",
    },
    hero: {
      eyebrow: "Ishyirahamwe ry'Umukino wa Karate mu Rwanda",
      title: "Kubaka Icyiciro Gishya cy'Abatware ba Karate mu Rwanda",
      subtitle: "Guteza imbere abakinnyi, gukomeza amakipe no kumenyekanisha ubunyamwuga bwa karate mu Rwanda.",
      join: "Injira muri Karate",
      competitions: "Amarushanwa Yegereje",
    },
    stats: {
      athletes: "Abakinnyi Banditse",
      clubs: "Amakipe Yemewe",
      coaches: "Abatoza Bafite Impamyabumenyi",
      events: "Ibikorwa bya Buri Mwaka",
    },
    common: {
      search: "Shakisha...",
      filter: "Gutoranya",
      all: "Byose",
      viewMore: "Reba Byinshi",
      register: "Iyandikishe Ubu",
      download: "Kura Kuri Murandasi",
      preview: "Reba Inyandiko",
      submit: "Ohereza",
      close: "Funga",
    },
  },
};

const I18nContext = createContext<I18nContextType>({
  lang: "en",
  setLang: () => {},
  t: (key) => key,
});

export function I18nProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Language>("en");

  useEffect(() => {
    const saved = localStorage.getItem("ferwaka_lang") as Language;
    if (saved && (saved === "en" || saved === "fr" || saved === "rw")) {
      setLangState(saved);
    }
  }, []);

  const setLang = (newLang: Language) => {
    setLangState(newLang);
    localStorage.setItem("ferwaka_lang", newLang);
  };

  const t = (keyPath: string, fallback?: string): string => {
    const parts = keyPath.split(".");
    let current: any = translations[lang];
    for (const part of parts) {
      if (current && typeof current === "object" && part in current) {
        current = current[part];
      } else {
        return fallback || keyPath;
      }
    }
    return typeof current === "string" ? current : fallback || keyPath;
  };

  return <I18nContext.Provider value={{ lang, setLang, t }}>{children}</I18nContext.Provider>;
}

export const useI18n = () => useContext(I18nContext);
