import { Camera, CheckCircle, Home, Navigation } from "lucide-react";
import { motion } from "motion/react";
import { useApp } from "../context/AppContext";

export function TokenConfirmPage() {
  const { t, tokenResult, setView } = useApp();

  if (!tokenResult) {
    setView("home");
    return null;
  }

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <header className="jln-gradient px-4 py-4 text-center">
        <p className="text-sm text-muted-foreground font-medium">
          {t("JLN Smart Assist", "JLN Smart Assist")}
        </p>
      </header>

      <main
        data-ocid="token.success_panel"
        className="flex-1 flex flex-col items-center px-4 py-8"
      >
        <motion.div
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ type: "spring", stiffness: 200, damping: 15 }}
          className="flex flex-col items-center"
        >
          <div className="token-circle mb-6">
            <div className="text-center">
              <p className="text-lg font-bold opacity-80 leading-none">
                {t("टोकन", "Token")}
              </p>
              <p className="text-4xl font-black leading-none mt-1">
                {tokenResult.tokenNumber}
              </p>
            </div>
          </div>

          <h1 className="text-2xl font-bold text-foreground text-center">
            {t("आपका टोकन मिल गया!", "Your token is confirmed!")}
          </h1>
          <p className="text-muted-foreground text-center mt-1">
            {t("आपका टोकन नंबर / Your Token Number", "Your Token Number")}
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.4 }}
          className="w-full mt-8 space-y-3"
        >
          {/* Info card */}
          <div className="jln-card p-4 space-y-3 bg-secondary">
            <div className="flex justify-between items-center">
              <span className="text-muted-foreground text-sm">
                {t("विभाग", "Department")}
              </span>
              <span className="font-bold text-foreground">
                {t(tokenResult.departmentNameHi, tokenResult.departmentNameEn)}
              </span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-muted-foreground text-sm">
                {t("नाम", "Name")}
              </span>
              <span className="font-bold text-foreground">
                {tokenResult.patientName}
              </span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-muted-foreground text-sm">
                {t("उम्र", "Age")}
              </span>
              <span className="font-bold text-foreground">
                {tokenResult.patientAge} {t("वर्ष", "years")}
              </span>
            </div>
            <div className="h-px bg-border" />
            <div className="flex justify-between items-center">
              <span className="text-muted-foreground text-sm">
                {t("आपके आगे मरीज", "Patients ahead")}
              </span>
              <span className="font-bold text-2xl text-primary">
                {tokenResult.queueLength}
              </span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-muted-foreground text-sm">
                {t("अनुमानित प्रतीक्षा", "Est. wait time")}
              </span>
              <span className="font-bold text-foreground">
                {tokenResult.estimatedWait} {t("मिनट", "min")}
              </span>
            </div>
          </div>

          <p className="text-xs text-center text-muted-foreground flex items-center justify-center gap-1">
            <Camera className="w-3.5 h-3.5" />
            {t("इस स्क्रीन का स्क्रीनशॉट लें", "Take a screenshot of this screen")}
          </p>

          {/* CTA buttons */}
          <button
            type="button"
            data-ocid="token.navigate_button"
            onClick={() => setView("map")}
            className="w-full bg-primary text-primary-foreground rounded-2xl py-4 text-lg font-bold flex items-center justify-center gap-3 touch-target transition-all hover:bg-primary/90 active:scale-95"
          >
            <Navigation className="w-5 h-5" />
            {t("अब नेविगेट करें", "Navigate Now")}
          </button>

          <button
            type="button"
            onClick={() => setView("home")}
            className="w-full bg-secondary text-secondary-foreground border border-border rounded-2xl py-4 text-lg font-bold flex items-center justify-center gap-3 touch-target transition-all hover:bg-accent active:scale-95"
          >
            <Home className="w-5 h-5 text-primary" />
            {t("होम पर जाएं", "Go to Home")}
          </button>
        </motion.div>
      </main>
    </div>
  );
}
