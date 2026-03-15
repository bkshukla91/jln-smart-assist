import { MapPin, Navigation } from "lucide-react";
import { TopBar } from "../components/TopBar";
import { useApp } from "../context/AppContext";

const MAP_HOTSPOTS = [
  {
    id: "main-gate",
    label: "मुख्य गेट",
    labelEn: "Main Gate",
    top: "82%",
    left: "18%",
    color: "bg-blue-500",
  },
  {
    id: "opd-gate",
    label: "OPD गेट",
    labelEn: "OPD Gate",
    top: "82%",
    left: "50%",
    color: "bg-primary",
  },
  {
    id: "emergency-gate",
    label: "इमरजेंसी गेट",
    labelEn: "Emergency Gate",
    top: "50%",
    left: "84%",
    color: "bg-destructive",
  },
  {
    id: "main-opd",
    label: "मुख्य OPD",
    labelEn: "Main OPD",
    top: "55%",
    left: "32%",
    color: "bg-primary",
  },
  {
    id: "medicine-block",
    label: "8-मंजिल ब्लॉक",
    labelEn: "8-Floor Block",
    top: "35%",
    left: "52%",
    color: "bg-emerald-600",
  },
  {
    id: "emergency-block",
    label: "इमरजेंसी",
    labelEn: "Emergency",
    top: "42%",
    left: "76%",
    color: "bg-destructive",
  },
  {
    id: "registration",
    label: "रजिस्ट्रेशन",
    labelEn: "Registration",
    top: "65%",
    left: "44%",
    color: "bg-orange-500",
  },
];

const GATE_DIRECTIONS: Record<string, { hi: string; en: string }> = {
  "Main Gate": {
    hi: "मुख्य गेट से अंदर जाएं → सीधे चलें → रजिस्ट्रेशन काउंटर पर जाएं",
    en: "Enter from Main Gate → Walk straight → Go to Registration Counter",
  },
  "OPD Gate": {
    hi: "OPD गेट से अंदर जाएं → दाईं ओर मुड़ें → रजिस्ट्रेशन काउंटर पर जाएं",
    en: "Enter from OPD Gate → Turn right → Go to Registration Counter",
  },
  "Emergency Gate": {
    hi: "इमरजेंसी गेट से अंदर जाएं → इमरजेंसी ब्लॉक तुरंत बाईं ओर है",
    en: "Enter from Emergency Gate → Emergency Block is immediately on left",
  },
  "Janana Gate": {
    hi: "जनाना हॉस्पिटल - पुष्कर बाईपास रोड (7 किमी) पर जाएं",
    en: "Janana Hospital - Go to Pushkar Bypass Road (7 km away)",
  },
};

export function MapPage() {
  const { t, selectedDept } = useApp();

  const gateDir = selectedDept
    ? (GATE_DIRECTIONS[selectedDept.gate] ?? GATE_DIRECTIONS["OPD Gate"])
    : null;

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <TopBar title={t("कैंपस नक्शा", "Campus Map")} showBack />

      <main className="flex-1 px-4 py-4">
        {selectedDept && (
          <div className="mb-4 bg-primary/10 border border-primary/30 rounded-2xl p-3 flex items-center gap-3">
            <Navigation className="w-5 h-5 text-primary flex-shrink-0" />
            <div>
              <p className="font-bold text-primary text-sm">
                {t(selectedDept.nameHi, selectedDept.nameEn)}
              </p>
              {gateDir && (
                <p className="text-xs text-muted-foreground mt-0.5">
                  {t(gateDir.hi, gateDir.en)}
                </p>
              )}
            </div>
          </div>
        )}

        {/* Map image with hotspots */}
        <div
          data-ocid="map.canvas_target"
          className="relative rounded-2xl overflow-hidden border-2 border-border shadow-card"
        >
          <img
            src="/assets/generated/jln-campus-map.dim_800x600.png"
            alt="JLN Campus Map"
            className="w-full h-auto"
          />

          {/* Hotspot overlays */}
          {MAP_HOTSPOTS.map((spot) => {
            const isSelected =
              selectedDept &&
              (spot.id.includes(
                selectedDept.gate.toLowerCase().split(" ")[0],
              ) ||
                (spot.id === "medicine-block" &&
                  selectedDept.building.includes("8-Floor")) ||
                (spot.id === "main-opd" &&
                  selectedDept.building.includes("Main OPD")) ||
                (spot.id === "emergency-block" && selectedDept.isEmergency));

            return (
              <div
                key={spot.id}
                className="map-hotspot flex flex-col items-center"
                style={{
                  top: spot.top,
                  left: spot.left,
                  transform: "translate(-50%, -50%)",
                }}
              >
                <div
                  className={`hotspot-label flex items-center gap-1 ${spot.color} text-white rounded-full px-2 py-1 text-xs font-bold shadow-md transition-transform ${
                    isSelected
                      ? "scale-125 ring-2 ring-white ring-offset-1"
                      : ""
                  }`}
                >
                  <MapPin className="w-3 h-3" />
                  <span>{t(spot.label, spot.labelEn)}</span>
                </div>
              </div>
            );
          })}
        </div>

        {/* General navigation instructions */}
        <div className="mt-4 jln-card p-4 bg-secondary">
          <h3 className="font-bold text-foreground mb-2">
            {t("सामान्य निर्देश", "General Instructions")}
          </h3>
          <ul className="space-y-1.5 text-sm text-muted-foreground">
            <li>📍 {t("मुख्य OPD गेट से प्रवेश करें", "Enter from Main OPD Gate")}</li>
            <li>
              📋{" "}
              {t(
                "पहले रजिस्ट्रेशन काउंटर पर जाएं",
                "First go to Registration Counter",
              )}
            </li>
            <li>🏥 {t("फिर अपने विभाग में जाएं", "Then go to your department")}</li>
            <li>
              🚨{" "}
              {t(
                "इमरजेंसी: सीधे इमरजेंसी गेट जाएं",
                "Emergency: Go directly to Emergency Gate",
              )}
            </li>
          </ul>
        </div>

        {/* Gate list */}
        <div className="mt-3 grid grid-cols-2 gap-2">
          {Object.entries(GATE_DIRECTIONS).map(([gate, dir]) => (
            <div key={gate} className="jln-card p-3 bg-white">
              <p className="font-bold text-xs text-primary mb-1">{gate}</p>
              <p className="text-xs text-muted-foreground">
                {t(dir.hi.split("→")[0].trim(), dir.en.split("→")[0].trim())}
              </p>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}
