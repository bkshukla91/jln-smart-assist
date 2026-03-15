import { useApp } from "../context/AppContext";

export function LangToggle() {
  const { lang, setLang } = useApp();

  return (
    <button
      type="button"
      data-ocid="lang.toggle"
      onClick={() => setLang(lang === "hi" ? "en" : "hi")}
      className="flex items-center gap-1 bg-white border-2 border-primary rounded-full px-3 py-1 text-sm font-bold text-primary shadow-sm touch-target transition-all hover:bg-secondary active:scale-95"
      aria-label="Switch language"
    >
      <span
        className={lang === "hi" ? "text-primary" : "text-muted-foreground"}
      >
        हिं
      </span>
      <span className="text-border">|</span>
      <span
        className={lang === "en" ? "text-primary" : "text-muted-foreground"}
      >
        EN
      </span>
    </button>
  );
}
