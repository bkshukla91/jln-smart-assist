import { AlertTriangle, Navigation, Send, Ticket } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useRef, useState } from "react";
import { DeptCard } from "../components/DeptCard";
import { TopBar } from "../components/TopBar";
import { useApp } from "../context/AppContext";
import { matchSymptomToDepartment } from "../data/departments";
import type { ChatMessage, StaticDepartment } from "../types";

function getBotResponse(
  symptom: string,
  lang: "hi" | "en",
): { text: string; dept: StaticDepartment } {
  const dept = matchSymptomToDepartment(symptom);
  const isEmergency = dept.isEmergency || dept.id === 10; // cardiology
  const isSatellite = dept.isSatellite;

  let text = "";
  if (lang === "hi") {
    text = `आपके लक्षणों के आधार पर आपको **${dept.nameHi}** विभाग में जाना चाहिए।`;
    if (isEmergency) text += " ⚠️ यह गंभीर हो सकता है। तुरंत इमरजेंसी में जाएं।";
    if (isSatellite) text += " यह विभाग जनाना हॉस्पिटल में है (7 किमी)।";
    text += `\n\nगेट: ${dept.gate} | ${dept.building}`;
  } else {
    text = `Based on your symptoms, please visit the **${dept.nameEn}** department.`;
    if (isEmergency)
      text += " ⚠️ This may be serious. Go to Emergency immediately.";
    if (isSatellite)
      text += " This department is at Janana Hospital (7 km away).";
    text += `\n\nGate: ${dept.gate} | ${dept.building}`;
  }
  return { text, dept };
}

const QUICK_SYMPTOMS_HI = [
  "बुखार",
  "आंख में दर्द",
  "हड्डी में दर्द",
  "पेट दर्द",
  "बच्चा बीमार",
  "सीने में दर्द",
];
const QUICK_SYMPTOMS_EN = [
  "Fever",
  "Eye pain",
  "Bone pain",
  "Stomach ache",
  "Child sick",
  "Chest pain",
];

export function ChatbotPage() {
  const { t, lang, setView, setSelectedDept } = useApp();
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: "welcome",
      role: "bot",
      text:
        lang === "hi"
          ? "नमस्ते! मैं JLN Smart Assist हूं। आपको क्या तकलीफ है? अपने लक्षण बताएं।"
          : "Hello! I'm JLN Smart Assist. What problem are you experiencing? Please describe your symptoms.",
    },
  ]);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);

  const sendMessage = (text?: string) => {
    const symptom = (text ?? input).trim();
    if (!symptom) return;

    const userMsg: ChatMessage = {
      id: `u-${Date.now()}`,
      role: "user",
      text: symptom,
    };

    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setIsTyping(true);

    setTimeout(() => {
      const { text: botText, dept } = getBotResponse(symptom, lang);
      const botMsg: ChatMessage = {
        id: `b-${Date.now()}`,
        role: "bot",
        text: botText,
        department: dept,
      };
      setMessages((prev) => [...prev, botMsg]);
      setIsTyping(false);
    }, 800);
  };

  const quickSymptoms = lang === "hi" ? QUICK_SYMPTOMS_HI : QUICK_SYMPTOMS_EN;

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <TopBar title={t("लक्षण सहायक", "Symptom Assistant")} showBack />

      {/* Quick symptom chips */}
      <div className="px-4 py-3 border-b border-border bg-secondary/50 overflow-x-auto">
        <p className="text-xs text-muted-foreground mb-2">
          {t("जल्दी चुनें:", "Quick select:")}
        </p>
        <div className="flex gap-2">
          {quickSymptoms.map((s) => (
            <button
              type="button"
              key={s}
              onClick={() => sendMessage(s)}
              className="flex-shrink-0 bg-white border border-primary/30 text-primary rounded-full px-3 py-1 text-sm font-medium hover:bg-secondary transition-colors active:scale-95"
            >
              {s}
            </button>
          ))}
        </div>
      </div>

      {/* Chat area */}
      <div className="flex-1 overflow-y-auto px-4 py-4 space-y-4">
        <AnimatePresence initial={false}>
          {messages.map((msg) => (
            <motion.div
              key={msg.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
              className={`flex flex-col ${msg.role === "user" ? "items-end" : "items-start"} gap-2`}
            >
              <div
                className={
                  msg.role === "user" ? "chat-bubble-user" : "chat-bubble-bot"
                }
              >
                {msg.text.split("\n").map((line) => (
                  <span key={line || Math.random()}>
                    {line.replace(/\*\*(.*?)\*\*/g, "$1")}
                    {true && <br />}
                  </span>
                ))}
              </div>

              {msg.department && (
                <div className="w-full max-w-sm">
                  <DeptCard
                    dept={msg.department}
                    onNavigate={() => {
                      setSelectedDept(msg.department!);
                      setView("map");
                    }}
                    onToken={() => {
                      setSelectedDept(msg.department!);
                      setView("token");
                    }}
                  />
                </div>
              )}

              {msg.department?.isEmergency && (
                <div className="flex items-center gap-2 bg-destructive/10 border border-destructive/30 rounded-xl px-3 py-2 text-sm text-destructive font-semibold">
                  <AlertTriangle className="w-4 h-4" />
                  {t(
                    "तुरंत इमरजेंसी ब्लॉक जाएं!",
                    "Go to Emergency Block immediately!",
                  )}
                </div>
              )}
            </motion.div>
          ))}
        </AnimatePresence>

        {isTyping && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="flex items-start"
          >
            <div className="chat-bubble-bot flex items-center gap-1">
              <span
                className="w-2 h-2 bg-primary rounded-full animate-bounce"
                style={{ animationDelay: "0ms" }}
              />
              <span
                className="w-2 h-2 bg-primary rounded-full animate-bounce"
                style={{ animationDelay: "150ms" }}
              />
              <span
                className="w-2 h-2 bg-primary rounded-full animate-bounce"
                style={{ animationDelay: "300ms" }}
              />
            </div>
          </motion.div>
        )}
        <div ref={bottomRef} />
      </div>

      {/* Input area */}
      <div className="sticky bottom-0 bg-white border-t border-border px-4 py-3">
        <div className="flex gap-2">
          <input
            data-ocid="chatbot.search_input"
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && sendMessage()}
            placeholder={t("अपने लक्षण लिखें...", "Type your symptoms...")}
            className="flex-1 border-2 border-input rounded-xl px-4 py-3 text-base focus:outline-none focus:border-primary transition-colors bg-background"
          />
          <button
            type="button"
            data-ocid="chatbot.submit_button"
            onClick={() => sendMessage()}
            disabled={!input.trim()}
            className="bg-primary text-primary-foreground rounded-xl px-4 py-3 touch-target font-semibold flex items-center gap-2 disabled:opacity-50 transition-all hover:bg-primary/90 active:scale-95"
          >
            <Send className="w-5 h-5" />
            {t("भेजें", "Send")}
          </button>
        </div>
      </div>
    </div>
  );
}
