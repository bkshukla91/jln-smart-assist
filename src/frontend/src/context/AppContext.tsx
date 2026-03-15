import { type ReactNode, createContext, useContext, useState } from "react";
import type { Lang, StaticDepartment, TokenResult, View } from "../types";

interface AppContextValue {
  lang: Lang;
  setLang: (l: Lang) => void;
  view: View;
  setView: (v: View) => void;
  selectedDept: StaticDepartment | null;
  setSelectedDept: (d: StaticDepartment | null) => void;
  tokenResult: TokenResult | null;
  setTokenResult: (t: TokenResult | null) => void;
  t: (hi: string, en: string) => string;
}

const AppContext = createContext<AppContextValue | null>(null);

export function AppProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Lang>("hi");
  const [view, setView] = useState<View>("home");
  const [selectedDept, setSelectedDept] = useState<StaticDepartment | null>(
    null,
  );
  const [tokenResult, setTokenResult] = useState<TokenResult | null>(null);

  const t = (hi: string, en: string) => (lang === "hi" ? hi : en);

  return (
    <AppContext.Provider
      value={{
        lang,
        setLang,
        view,
        setView,
        selectedDept,
        setSelectedDept,
        tokenResult,
        setTokenResult,
        t,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error("useApp must be used within AppProvider");
  return ctx;
}
