"use client";

import dynamic from "next/dynamic";
import "leaflet/dist/leaflet.css";

const LocationsMapInner = dynamic(
  () => import("./locations-map-inner").then((mod) => mod.LocationsMapInner),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-full w-full items-center justify-center bg-slate-100">
        <span className="text-sm text-slate-600">Loading map</span>
      </div>
    ),
  }
);

export const LocationsMap = () => (
  <div className="h-80 w-full overflow-hidden rounded-2xl border border-slate-200 sm:h-[26rem]">
    <LocationsMapInner />
  </div>
);
