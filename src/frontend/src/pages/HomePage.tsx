import {
  AlertTriangle,
  Map as MapIcon,
  MessageCircle,
  Phone,
  Search,
  Ticket,
} from "lucide-react";
import { motion } from "motion/react";
import { LangToggle } from "../components/LangToggle";
import { useApp } from "../context/AppContext";

const quickActions = [
  {
    id: "chatbot",
    icon: MessageCircle,
    hiLabel: "लक्षण बताएं",
    enLabel: "Tell Symptoms",
    hiSub: "AI सहायक से बात करें",
    enSub: "Chat with AI assistant",
    view: "chatbot" as const,
    color: "bg-emerald-50 border-emerald-200",
    iconColor: "text-emerald-600",
    ocid: "home.chatbot_button",
  },
  {
    id: "departments",
    icon: Search,
    hiLabel: "विभाग खोजें",
    enLabel: "Find Department",
    hiSub: "सभी विभागों की जानकारी",
    enSub: "All departments info",
    view: "departments" as const,
    color: "bg-blue-50 border-blue-200",
    iconColor: "text-blue-600",
    ocid: "home.department_button",
  },
  {
    id: "map",
    icon: MapIcon,
    hiLabel: "कैंपस नक्शा",
    enLabel: "Campus Map",
    hiSub: "रास्ता खोजें",
    enSub: "Find your way",
    view: "map" as const,
    color: "bg-orange-50 border-orange-200",
    iconColor: "text-orange-600",
    ocid: "home.map_button",
  },
  {
    id: "token",
    icon: Ticket,
    hiLabel: "टोकन लें",
    enLabel: "Get Token",
    hiSub: "लाइन में जगह पक्की करें",
    enSub: "Secure your spot",
    view: "token" as const,
    color: "bg-purple-50 border-purple-200",
    iconColor: "text-purple-600",
    ocid: "home.token_button",
  },
];

export function HomePage() {
  const { t, setView } = useApp();

  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* Header */}
      <header className="jln-gradient px-4 pt-8 pb-6">
        <div className="flex justify-end mb-4">
          <LangToggle />
        </div>
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="flex flex-col items-center text-center"
        >
          <img
            src="/assets/generated/jln-logo-transparent.dim_200x200.png"
            alt="JLN Hospital Logo"
            className="w-20 h-20 object-contain mb-3"
          />
          <h1 className="font-display text-xl font-bold text-foreground leading-tight">
            {t(
              "जवाहरलाल नेहरू हॉस्पिटल, अजमेर",
              "Jawaharlal Nehru Hospital, Ajmer",
            )}
          </h1>
          <p className="text-primary font-bold text-lg mt-1">
            JLN Smart Assist
          </p>
          <p className="text-muted-foreground text-sm mt-1">
            {t("आपकी सेवा में हमेशा तत्पर", "Always at your service")}
          </p>
        </motion.div>
      </header>

      {/* Quick Actions */}
      <main className="flex-1 px-4 py-6">
        <h2 className="text-base font-semibold text-muted-foreground mb-4">
          {t("आप क्या करना चाहते हैं?", "What would you like to do?")}
        </h2>
        <div className="grid grid-cols-2 gap-3">
          {quickActions.map((action, i) => (
            <motion.button
              type="button"
              key={action.id}
              data-ocid={action.ocid}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1, duration: 0.4 }}
              onClick={() => setView(action.view)}
              className={`${action.color} border-2 rounded-2xl p-4 flex flex-col items-start gap-2 touch-target transition-all hover:scale-105 active:scale-95 shadow-sm text-left w-full`}
            >
              <action.icon className={`w-8 h-8 ${action.iconColor}`} />
              <div>
                <p className="font-bold text-foreground text-base leading-tight">
                  {t(action.hiLabel, action.enLabel)}
                </p>
                <p className="text-xs text-muted-foreground mt-0.5">
                  {t(action.hiSub, action.enSub)}
                </p>
              </div>
            </motion.button>
          ))}
        </div>

        {/* OPD Hours */}
        <div className="mt-4 jln-card p-4 bg-secondary">
          <div className="flex items-center gap-2 mb-2">
            <Phone className="w-4 h-4 text-primary" />
            <span className="font-semibold text-sm text-foreground">
              {t("OPD समय", "OPD Timings")}
            </span>
          </div>
          <p className="text-sm text-muted-foreground">
            {t(
              "सोमवार - शनिवार: सुबह 8 बजे - दोपहर 2 बजे",
              "Mon - Sat: 8:00 AM - 2:00 PM",
            )}
          </p>
          <p className="text-sm text-muted-foreground">
            {t("रजिस्ट्रेशन: सुबह 7:30 बजे से", "Registration: From 7:30 AM")}
          </p>
        </div>
      </main>

      {/* Emergency Banner */}
      <div
        data-ocid="home.emergency_panel"
        className="mx-4 mb-4 bg-destructive text-destructive-foreground rounded-2xl p-4 flex items-center gap-3 pulse-emergency"
      >
        <AlertTriangle className="w-6 h-6 flex-shrink-0" />
        <div>
          <p className="font-bold text-sm">
            {t("इमरजेंसी: 24/7 उपलब्ध", "Emergency: 24/7 Available")}
          </p>
          <p className="text-xs opacity-90">
            {t(
              "इमरजेंसी गेट, JLN हॉस्पिटल रोड",
              "Emergency Gate, JLN Hospital Road",
            )}
          </p>
        </div>
      </div>

      {/* Footer */}
      <footer className="text-center py-3 text-xs text-muted-foreground border-t border-border">
        © {new Date().getFullYear()} JLN Smart Assist ·{" "}
        <a
          href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(window.location.hostname)}`}
          className="text-primary hover:underline"
          target="_blank"
          rel="noopener noreferrer"
        >
          Built with caffeine.ai
        </a>
      </footer>
    </div>
  );
}
