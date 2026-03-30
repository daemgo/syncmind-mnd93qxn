"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { equipmentStatusColors } from "@/mock/dashboard";
import type { Equipment } from "@/types/dashboard";

interface EquipmentGridProps {
  equipment: Equipment[];
  title?: string;
}

export function EquipmentGrid({ equipment, title = "设备状态分布" }: EquipmentGridProps) {
  return (
    <Card className="bg-slate-800/50 border-slate-700 hover:border-slate-600 transition-all h-full">
      <CardHeader className="pb-3">
        <CardTitle className="text-base font-medium text-slate-200">{title}</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-4 gap-3">
          {equipment.map((eq) => {
            const colors = equipmentStatusColors[eq.status] || equipmentStatusColors["备用"];
            return (
              <div
                key={eq.id}
                className={`relative p-3 rounded-lg border ${colors.bg} ${colors.border} transition-all hover:scale-105 cursor-pointer`}
              >
                <div className="flex flex-col items-center justify-center gap-1">
                  <span className={`text-lg font-bold ${colors.text}`}>{eq.status}</span>
                  <span className="text-xs text-slate-400 text-center truncate w-full">
                    {eq.name}
                  </span>
                  <span className="text-xs text-slate-500">{eq.code}</span>
                </div>
                {/* Fault indicator - flashing red dot */}
                {eq.status === "故障" && (
                  <div className="absolute -top-1 -right-1 w-3 h-3">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-3 w-3 bg-red-500"></span>
                  </div>
                )}
              </div>
            );
          })}
        </div>
        {/* Legend */}
        <div className="mt-4 flex flex-wrap gap-4 justify-center">
          {Object.entries(equipmentStatusColors).map(([status, colors]) => (
            <div key={status} className="flex items-center gap-2">
              <div className={`w-3 h-3 rounded ${colors.bg} ${colors.border} border`} />
              <span className="text-xs text-slate-400">{status}</span>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}

// Zone-based equipment grid
interface ZoneEquipmentGridProps {
  zones: { zone: string; equipment: Equipment[] }[];
}

export function ZoneEquipmentGrid({ zones }: ZoneEquipmentGridProps) {
  return (
    <Card className="bg-slate-800/50 border-slate-700 hover:border-slate-600 transition-all h-full">
      <CardHeader className="pb-3">
        <CardTitle className="text-base font-medium text-slate-200">设备状态分布（按产线）</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {zones.map((zone) => (
            <div key={zone.zone}>
              <div className="text-sm font-medium text-slate-400 mb-2">{zone.zone}</div>
              <div className="flex gap-2 flex-wrap">
                {zone.equipment.map((eq) => {
                  const colors = equipmentStatusColors[eq.status] || equipmentStatusColors["备用"];
                  return (
                    <div
                      key={eq.id}
                      className={`relative p-2 rounded-lg border ${colors.bg} ${colors.border} min-w-[100px] transition-all hover:scale-105 cursor-pointer`}
                    >
                      <div className="flex flex-col items-center justify-center gap-1">
                        <span className={`text-sm font-bold ${colors.text}`}>{eq.status}</span>
                        <span className="text-xs text-slate-400 text-center truncate w-full">
                          {eq.name.replace(/^数控|^齿条|^刮/, "")}
                        </span>
                      </div>
                      {eq.status === "故障" && (
                        <div className="absolute -top-1 -right-1 w-2.5 h-2.5">
                          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
                          <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-red-500"></span>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
