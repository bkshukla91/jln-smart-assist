import { useQuery } from "@tanstack/react-query";
import { Search } from "lucide-react";
import { useMemo, useState } from "react";
import { DeptCard } from "../components/DeptCard";
import { TopBar } from "../components/TopBar";
import { useApp } from "../context/AppContext";
import { STATIC_DEPARTMENTS } from "../data/departments";
import { useActor } from "../hooks/useActor";
import type { StaticDepartment } from "../types";

function backendDeptToStatic(d: any): StaticDepartment {
  return {
    id: Number(d.id),
    nameEn: d.nameEn,
    nameHi: d.nameHi,
    building: d.building,
    floor: Number(d.floor),
    roomNumbers: (d.roomNumbers as bigint[]).map(Number),
    gate: d.gate,
    isEmergency: d.isEmergency,
    isSatellite: d.isSatellite,
    satelliteLocation: d.satelliteLocation,
  };
}

export function DepartmentsPage() {
  const { t, setView, setSelectedDept } = useApp();
  const [search, setSearch] = useState("");
  const { actor, isFetching } = useActor();

  const { data: backendDepts } = useQuery({
    queryKey: ["departments"],
    queryFn: async () => {
      if (!actor) return null;
      const res = await actor.getDepartments();
      return res.map(backendDeptToStatic);
    },
    enabled: !!actor && !isFetching,
  });

  const departments = backendDepts ?? STATIC_DEPARTMENTS;

  const filtered = useMemo(() => {
    if (!search.trim()) return departments;
    const q = search.toLowerCase();
    return departments.filter(
      (d) =>
        d.nameHi.toLowerCase().includes(q) ||
        d.nameEn.toLowerCase().includes(q) ||
        d.building.toLowerCase().includes(q),
    );
  }, [departments, search]);

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <TopBar title={t("विभाग खोजें", "Find Department")} showBack />

      <div className="sticky top-[61px] z-40 bg-white px-4 py-3 border-b border-border">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
          <input
            data-ocid="dept.search_input"
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder={t("विभाग खोजें...", "Search departments...")}
            className="w-full pl-10 pr-4 py-3 border-2 border-input rounded-xl text-base focus:outline-none focus:border-primary transition-colors"
          />
        </div>
      </div>

      <main className="flex-1 px-4 py-4 space-y-3">
        {filtered.length === 0 ? (
          <div className="text-center py-16 text-muted-foreground">
            <Search className="w-12 h-12 mx-auto mb-3 opacity-30" />
            <p className="text-lg font-medium">
              {t("कोई विभाग नहीं मिला", "No department found")}
            </p>
          </div>
        ) : (
          filtered.map((dept, i) => (
            <DeptCard
              key={dept.id}
              dept={dept}
              index={i + 1}
              onNavigate={() => {
                setSelectedDept(dept);
                setView("map");
              }}
              onToken={() => {
                setSelectedDept(dept);
                setView("token");
              }}
            />
          ))
        )}
      </main>
    </div>
  );
}
