import { LayoutGrid } from "lucide-react";

export default function ListingsPage() {
  return (
    <div className="container mx-auto px-4 py-8 flex-1">
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-heading font-bold mb-2">Land Listings</h1>
          <p className="text-muted-foreground">Browse available agricultural properties for lease.</p>
        </div>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {[1, 2, 3, 4, 5, 6].map((i) => (
          <div key={i} className="border border-border rounded-xl overflow-hidden bg-card text-card-foreground shadow-sm hover:shadow-md transition-shadow">
            <div className="aspect-video bg-muted flex items-center justify-center relative">
               <span className="text-muted-foreground font-medium">Property Image {i}</span>
               <div className="absolute top-3 right-3 bg-secondary text-secondary-foreground px-2 py-1 rounded text-xs font-semibold">
                  For Lease
               </div>
            </div>
            <div className="p-5">
              <h3 className="font-bold text-lg mb-1">Prime Farmland Parcel {i}</h3>
              <p className="text-muted-foreground text-sm mb-4">Location • 50 Acres • Loam Soil</p>
              <div className="flex items-center justify-between border-t border-border pt-4">
                 <span className="font-semibold text-primary">$150 / acre / yr</span>
                 <button className="text-sm font-medium hover:underline">View Details</button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
