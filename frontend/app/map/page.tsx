import { Map } from "lucide-react";
import dynamic from "next/dynamic";

const InteractiveMap = dynamic(() => import("@/components/InteractiveMap"), {
  ssr: false,
});

export default function MapPage() {
  return (
    <div className="flex-1 flex flex-col items-center justify-center text-center p-8">
      <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center text-primary mb-6">
        <Map className="w-8 h-8" />
      </div>
      <h1 className="text-4xl font-heading font-bold mb-4">Interactive GIS Map</h1>
      <p className="text-muted-foreground text-lg max-w-lg mb-8">
        Explore agricultural land parcels, analyze soil data, and view high-resolution satellite imagery.
      </p>
      
      <div className="w-full max-w-6xl aspect-[16/9] md:aspect-[21/9] min-h-[500px] bg-card rounded-xl shadow-lg border border-border p-2">
         <InteractiveMap />
      </div>
    </div>
  );
}
