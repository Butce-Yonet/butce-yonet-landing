export default defineNuxtPlugin(() => {
  const { lang, setLang } = useLang();
  const { theme, setTheme } = useTheme();

  const savedLang = localStorage.getItem("by_lang") || "tr";
  const savedTheme = localStorage.getItem("by_theme") || "light";

  if (savedLang !== lang.value) setLang(savedLang);
  if (savedTheme !== theme.value) setTheme(savedTheme);
});
