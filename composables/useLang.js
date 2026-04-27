import { useState, computed } from "#imports";
import { I18N } from "~/lib/i18n";

export const useLang = () => {
  const lang = useState("lang", () => "tr");
  const t = computed(() => I18N[lang.value] || I18N.tr);

  const setLang = (l) => {
    lang.value = l;
    if (import.meta.client) {
      localStorage.setItem("by_lang", l);
      document.documentElement.setAttribute("lang", l);
    }
  };

  return { lang, setLang, t };
};
