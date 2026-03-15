import { ArrowLeft } from "lucide-react";
import { useApp } from "../context/AppContext";
import type { View } from "../types";
import { LangToggle } from "./LangToggle";

interface TopBarProps {
  title: string;
  showBack?: boolean;
  backView?: View;
}

export function TopBar({
  title,
  showBack = false,
  backView = "home",
}: TopBarProps) {
  const { setView } = useApp();

  return (
    <header className="sticky top-0 z-50 bg-white border-b border-border flex items-center justify-between px-4 py-3 shadow-xs">
      <div className="flex items-center gap-2">
        {showBack && (
          <button
            type="button"
            onClick={() => setView(backView)}
            className="p-2 rounded-full hover:bg-secondary transition-colors touch-target"
            aria-label="Go back"
          >
            <ArrowLeft className="w-5 h-5 text-primary" />
          </button>
        )}
        <span className="font-display font-bold text-lg text-foreground leading-tight">
          {title}
        </span>
      </div>
      <LangToggle />
    </header>
  );
}
