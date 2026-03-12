"use client";

import { useEffect, useState } from "react";
import { MapContainer, TileLayer, Marker, Popup, Polygon, useMap } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import L from "leaflet";

// Fix for default marker icons not showing in Next.js/Leaflet
const iconRetinaUrl = "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png";
const iconUrl = "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png";
const shadowUrl = "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png";

const customIcon = new L.Icon({
  iconUrl,
  iconRetinaUrl,
  shadowUrl,
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  tooltipAnchor: [16, -28],
  shadowSize: [41, 41]
});

// Dummy Geodata for Land Parcels
const mockParcels = [
  {
    id: 1,
    name: "Northridge Farm",
    owner: "John Smith",
    price: "$200/acre/yr",
    soil: "Loam",
    coordinates: [
      [38.5, -98.2],
      [38.5, -98.1],
      [38.4, -98.1],
      [38.4, -98.2],
    ] as [number, number][],
    color: "#22c55e", // primary green
  },
  {
    id: 2,
    name: "Valley Creek Property",
    owner: "Sarah Jenkins",
    price: "$150/acre/yr",
    soil: "Clay loam",
    coordinates: [
      [38.3, -98.0],
      [38.3, -97.9],
      [38.2, -97.9],
      [38.2, -98.0]
    ] as [number, number][],
    color: "#eab308", // accent yellow
  }
];

export default function InteractiveMap() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return (
      <div className="w-full h-full min-h-[500px] flex items-center justify-center bg-muted/20 animate-pulse rounded-xl border border-border">
        <p className="text-muted-foreground font-medium flex items-center gap-2">
            <span className="w-4 h-4 border-2 border-primary border-t-transparent rounded-full animate-spin"></span>
            Loading GIS Data...
        </p>
      </div>
    );
  }

  return (
    <div className="w-full h-full min-h-[600px] rounded-xl overflow-hidden border border-border shadow-sm flex flex-col relative z-0">
      <MapContainer 
        center={[38.35, -98.05]} 
        zoom={9} 
        scrollWheelZoom={true} 
        className="w-full h-full z-0 flex-1"
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        
        {/* Sample Point Marker */}
        <Marker position={[38.35, -98.05]} icon={customIcon}>
          <Popup className="font-sans">
            <div className="p-1">
              <h3 className="font-bold text-base mb-1">AgriLease HQ</h3>
              <p className="text-sm text-muted-foreground">Central tracking station</p>
            </div>
          </Popup>
        </Marker>

        {/* Sample Land Parcels */}
        {mockParcels.map((parcel) => (
          <Polygon 
            key={parcel.id}
            positions={parcel.coordinates} 
            pathOptions={{ 
              color: parcel.color, 
              fillColor: parcel.color, 
              fillOpacity: 0.4,
              weight: 2
            }}
          >
            <Popup className="font-sans min-w-[200px]">
              <div className="p-1">
                <div className="flex items-center gap-2 mb-2">
                    <span className="w-3 h-3 rounded-full" style={{ backgroundColor: parcel.color }}></span>
                    <h3 className="font-bold text-base m-0 leading-tight">{parcel.name}</h3>
                </div>
                <div className="space-y-1 text-sm border-t border-border pt-2 mt-2">
                    <p className="flex justify-between m-0">
                        <span className="text-muted-foreground">Owner:</span> 
                        <span className="font-medium">{parcel.owner}</span>
                    </p>
                    <p className="flex justify-between m-0">
                        <span className="text-muted-foreground">Soil:</span> 
                        <span className="font-medium">{parcel.soil}</span>
                    </p>
                    <p className="flex justify-between m-0">
                        <span className="text-muted-foreground">Rate:</span> 
                        <span className="font-semibold text-primary">{parcel.price}</span>
                    </p>
                </div>
                <button className="w-full mt-3 bg-secondary text-secondary-foreground py-1.5 rounded-md text-xs font-semibold hover:bg-secondary/80 transition-colors">
                    View Full Details
                </button>
              </div>
            </Popup>
          </Polygon>
        ))}
      </MapContainer>
    </div>
  );
}
