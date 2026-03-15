import { Badge } from "@/components/ui/badge";
import { AlertTriangle, MapPin, Navigation, Ticket } from "lucide-react";
import { useApp } from "../context/AppContext";
import type { StaticDepartment } from "../types";

interface DeptCardProps {
  dept: StaticDepartment;
  onNavigate?: () => void;
  onToken?: () => void;
  index?: number;
}

export function DeptCard({
  dept,
  onNavigate,
  onToken,
  index = 1,
}: DeptCardProps) {
  const { t } = useApp();
  const floorLabel =
    dept.floor === 0
      ? t("भूतल", "Ground Floor")
      : `${t("मंजिल", "Floor")} ${dept.floor}`;
  const rooms =
    dept.roomNumbers.length > 0
      ? `${t("कमरा", "Room")} ${dept.roomNumbers[0]}${dept.roomNumbers.length > 1 ? `-${dept.roomNumbers[dept.roomNumbers.length - 1]}` : ""}`
      : "";

  return (
    <div
      data-ocid={`dept.item.${index}`}
      className="jln-card p-4 animate-fade-in"
    >
      <div className="flex items-start justify-between mb-2">
        <div className="flex-1">
          <h3 className="text-lg font-bold text-foreground leading-tight">
            {dept.nameHi}
          </h3>
          <p className="text-sm text-muted-foreground">{dept.nameEn}</p>
        </div>
        <div className="flex flex-col items-end gap-1">
          {dept.isEmergency && (
            <Badge className="bg-destructive text-destructive-foreground text-xs font-bold pulse-emergency">
              <AlertTriangle className="w-3 h-3 mr-1" />
              24/7
            </Badge>
          )}
          {dept.isSatellite && (
            <Badge className="bg-warning-amber text-white text-xs">
              जनाना (7km)
            </Badge>
          )}
        </div>
      </div>

      <div className="flex flex-wrap gap-x-4 gap-y-1 text-sm text-muted-foreground mb-3">
        <span className="flex items-center gap-1">
          <MapPin className="w-3.5 h-3.5 text-primary" />
          {dept.building}
        </span>
        <span>{floorLabel}</span>
        {rooms && <span>{rooms}</span>}
        <span className="font-medium text-primary">{dept.gate}</span>
        {dept.isSatellite && dept.satelliteLocation && (
          <span className="text-warning-amber">{dept.satelliteLocation}</span>
        )}
      </div>

      {(onNavigate || onToken) && (
        <div className="flex gap-2">
          {onNavigate && (
            <button
              type="button"
              data-ocid="dept.navigate_button"
              onClick={onNavigate}
              className="flex-1 flex items-center justify-center gap-2 bg-primary text-primary-foreground rounded-xl py-2.5 font-semibold text-sm touch-target transition-all hover:bg-primary/90 active:scale-95"
            >
              <Navigation className="w-4 h-4" />
              {t("नेविगेट करें", "Navigate")}
            </button>
          )}
          {onToken && (
            <button
              type="button"
              data-ocid="dept.token_button"
              onClick={onToken}
              className="flex-1 flex items-center justify-center gap-2 bg-secondary text-secondary-foreground border border-primary/30 rounded-xl py-2.5 font-semibold text-sm touch-target transition-all hover:bg-accent active:scale-95"
            >
              <Ticket className="w-4 h-4 text-primary" />
              {t("टोकन लें", "Get Token")}
            </button>
          )}
        </div>
      )}
    </div>
  );
}
