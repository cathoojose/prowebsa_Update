import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import fr from "../Translations/fr.json";
import en from "../Translations/en.json";

// Récupère la langue sauvegardée ou utilise "en" par défaut
const savedLanguage = localStorage.getItem("i18nextLng") || "fr";

i18n
  .use(initReactI18next)
  .init({
    resources: {
      fr: { translation: fr },
      en: { translation: en },
    },
    lng: savedLanguage,
    fallbackLng: "fr",
    debug: false,
    interpolation: { escapeValue: false },
  });

// Écoute les changements de langue et les sauvegarde
i18n.on("languageChanged", (lng) => {
  localStorage.setItem("i18nextLng", lng);
});

export default i18n;
