import { Loader2, Ticket } from "lucide-react";
import { useState } from "react";
import { TopBar } from "../components/TopBar";
import { useApp } from "../context/AppContext";
import { STATIC_DEPARTMENTS } from "../data/departments";
import { useActor } from "../hooks/useActor";
import type { StaticDepartment } from "../types";

export function TokenPage() {
  const { t, selectedDept, setView, setTokenResult } = useApp();
  const { actor } = useActor();
  const [name, setName] = useState("");
  const [age, setAge] = useState("");
  const [phone, setPhone] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [localDept, setLocalDept] = useState<StaticDepartment | null>(
    selectedDept,
  );

  const effectiveDept = localDept ?? selectedDept ?? STATIC_DEPARTMENTS[0];

  const handleSubmit = async () => {
    if (!name.trim()) {
      setError(t("कृपया नाम भरें", "Please enter name"));
      return;
    }
    if (!age || Number(age) < 1 || Number(age) > 120) {
      setError(t("कृपया सही उम्र भरें", "Please enter valid age"));
      return;
    }
    setError("");
    setLoading(true);

    try {
      let tokenNumber: string;
      let queueLength: number;
      let estimatedWait: number;

      if (actor) {
        const token = await actor.registerPatient(
          name.trim(),
          BigInt(age),
          phone.trim() || null,
          BigInt(effectiveDept.id),
        );
        const qStatus = await actor.getQueueStatus(BigInt(effectiveDept.id));
        tokenNumber = token.tokenNumber;
        queueLength = Number(qStatus.queueLength);
        estimatedWait = Number(qStatus.estimatedWait);
      } else {
        // Offline fallback
        const prefix = effectiveDept.nameEn.charAt(0).toUpperCase();
        const num = String(Math.floor(Math.random() * 50) + 1).padStart(3, "0");
        tokenNumber = `${prefix}-${num}`;
        queueLength = Math.floor(Math.random() * 10) + 1;
        estimatedWait = queueLength * 10;
      }

      setTokenResult({
        tokenNumber,
        patientName: name.trim(),
        patientAge: Number(age),
        departmentId: effectiveDept.id,
        departmentNameHi: effectiveDept.nameHi,
        departmentNameEn: effectiveDept.nameEn,
        queueLength,
        estimatedWait,
      });
      setView("token-confirm");
    } catch {
      setError(
        t(
          "कुछ गलत हुआ। पुनः प्रयास करें।",
          "Something went wrong. Please try again.",
        ),
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <TopBar title={t("टोकन प्राप्त करें", "Get Your Token")} showBack />

      <main className="flex-1 px-4 py-6">
        {/* Department selector */}
        <div className="jln-card p-4 mb-6 bg-secondary">
          <p className="text-xs text-muted-foreground mb-1">
            {t("चुना हुआ विभाग", "Selected Department")}
          </p>
          <div className="flex items-center justify-between">
            <div>
              <p className="font-bold text-foreground">
                {effectiveDept.nameHi}
              </p>
              <p className="text-sm text-muted-foreground">
                {effectiveDept.nameEn}
              </p>
            </div>
            <select
              className="border border-input rounded-lg px-2 py-1 text-sm focus:outline-none focus:border-primary bg-white"
              value={effectiveDept.id}
              onChange={(e) => {
                const dept = STATIC_DEPARTMENTS.find(
                  (d) => d.id === Number(e.target.value),
                );
                if (dept) setLocalDept(dept);
              }}
            >
              {STATIC_DEPARTMENTS.map((d) => (
                <option key={d.id} value={d.id}>
                  {d.nameHi} / {d.nameEn}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Form */}
        <div className="space-y-5">
          <div>
            <label
              htmlFor="token-name"
              className="block text-sm font-semibold text-foreground mb-2"
            >
              {t("नाम", "Name")} <span className="text-destructive">*</span>
            </label>
            <input
              id="token-name"
              data-ocid="token.input"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder={t("अपना नाम लिखें", "Enter your name")}
              className="w-full border-2 border-input rounded-xl px-4 py-4 text-lg focus:outline-none focus:border-primary transition-colors touch-target"
            />
          </div>

          <div>
            <label
              htmlFor="token-age"
              className="block text-sm font-semibold text-foreground mb-2"
            >
              {t("उम्र", "Age")} <span className="text-destructive">*</span>
            </label>
            <input
              id="token-age"
              data-ocid="token.age_input"
              type="number"
              value={age}
              onChange={(e) => setAge(e.target.value)}
              placeholder={t("उम्र लिखें (वर्ष)", "Enter age (years)")}
              min={1}
              max={120}
              className="w-full border-2 border-input rounded-xl px-4 py-4 text-lg focus:outline-none focus:border-primary transition-colors touch-target"
            />
          </div>

          <div>
            <label
              htmlFor="token-phone"
              className="block text-sm font-semibold text-foreground mb-2"
            >
              {t("मोबाइल नंबर", "Phone Number")}
              <span className="text-muted-foreground text-xs ml-2">
                {t("(वैकल्पिक)", "(optional)")}
              </span>
            </label>
            <input
              id="token-phone"
              data-ocid="token.phone_input"
              type="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder={t("मोबाइल नंबर लिखें", "Enter phone number")}
              className="w-full border-2 border-input rounded-xl px-4 py-4 text-lg focus:outline-none focus:border-primary transition-colors touch-target"
            />
          </div>

          {error && (
            <p className="text-destructive text-sm font-medium bg-destructive/10 rounded-xl px-4 py-3">
              {error}
            </p>
          )}

          <button
            type="button"
            data-ocid="token.submit_button"
            onClick={handleSubmit}
            disabled={loading}
            className="w-full bg-primary text-primary-foreground rounded-2xl py-5 text-xl font-bold flex items-center justify-center gap-3 touch-target transition-all hover:bg-primary/90 active:scale-98 disabled:opacity-60 shadow-glow"
          >
            {loading ? (
              <Loader2 className="w-6 h-6 animate-spin" />
            ) : (
              <Ticket className="w-6 h-6" />
            )}
            {loading
              ? t("प्रतीक्षा करें...", "Please wait...")
              : t("टोकन लें", "Get Token")}
          </button>
        </div>
      </main>
    </div>
  );
}
