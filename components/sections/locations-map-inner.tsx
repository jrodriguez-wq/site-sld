"use client";

import { MapContainer, Marker, Popup, TileLayer } from "react-leaflet";
import L from "leaflet";
import { MAIN_OFFICE, getDirectionsUrl } from "@/data/offices";

const officeIcon = L.divIcon({
  html: `<div style="width:28px;height:28px;background:#D4AF37;border:3px solid white;border-radius:50% 50% 50% 0;transform:rotate(-45deg);box-shadow:0 2px 10px rgba(0,0,0,0.35)"></div>`,
  className: "custom-marker",
  iconSize: [28, 28],
  iconAnchor: [14, 28],
  popupAnchor: [0, -26],
});

const position: [number, number] = [MAIN_OFFICE.lat, MAIN_OFFICE.lng];

export const LocationsMapInner = () => (
  <MapContainer center={position} zoom={14} scrollWheelZoom={false} className="z-0 h-full w-full">
    <TileLayer
      attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
      url="https://tile.openstreetmap.org/{z}/{x}/{y}.png"
    />
    <Marker position={position} icon={officeIcon} alt={MAIN_OFFICE.name}>
      <Popup>
        <strong>{MAIN_OFFICE.name}</strong>
        <br />
        {MAIN_OFFICE.address}
        <br />
        {MAIN_OFFICE.city}
        <br />
        <a
          href={getDirectionsUrl(MAIN_OFFICE.address, MAIN_OFFICE.city)}
          target="_blank"
          rel="noopener noreferrer"
        >
          Get directions
        </a>
      </Popup>
    </Marker>
  </MapContainer>
);
