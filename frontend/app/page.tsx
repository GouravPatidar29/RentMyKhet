import { Button } from "@/components/ui/Button";
import { Map, ShieldCheck, TrendingUp, Sprout } from "lucide-react";
import Link from "next/link";

export default function Home() {
  return (
    <div className="flex flex-col flex-1">
      {/* Hero Section */}
      <section className="relative flex-1 flex flex-col items-center justify-center text-center px-4 py-32 overflow-hidden">
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-primary/15 via-background to-background"></div>
        
        <div className="max-w-4xl mx-auto space-y-8 animate-[fade-in-up_0.8s_ease-out]">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4">
            <Sprout className="w-4 h-4" />
            <span>The Future of Land Leasing</span>
          </div>
          <h1 className="text-5xl md:text-7xl font-heading font-bold text-foreground tracking-tight">
            Next-Generation <span className="text-primary">Agricultural Land</span> Platform
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            Digitizing rural property, streamlining land transactions, and empowering data-driven decisions for farmers, investors, and developers.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
            <Button size="lg" className="w-full sm:w-auto text-lg gap-2 shadow-lg hover:shadow-primary/25 transition-all">
              <Map className="w-5 h-5" /> Explore GIS Map
            </Button>
            <Button size="lg" variant="outline" className="w-full sm:w-auto text-lg bg-white/50 backdrop-blur hover:bg-white/80">
              View Analytics
            </Button>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24 bg-white/50 backdrop-blur-sm relative border-t border-border/50">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-heading font-bold mb-4">Powerful Features for Modern Agriculture</h2>
            <p className="text-muted-foreground text-lg">Everything you need to manage, analyze, and lease agricultural land securely in one comprehensive platform.</p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-6 lg:gap-8">
            <div className="p-8 rounded-3xl bg-white border border-border/50 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
              <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center text-primary mb-6">
                <Map className="w-7 h-7" />
              </div>
              <h3 className="text-2xl font-bold mb-3 font-heading">Interactive GIS Mapping</h3>
              <p className="text-muted-foreground leading-relaxed">
                Visualize soil quality, water access, and typography data dynamically overlaid on high-resolution satellite imagery.
              </p>
            </div>
            
            <div className="p-8 rounded-3xl bg-white border border-border/50 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
              <div className="w-14 h-14 rounded-2xl bg-accent/20 flex items-center justify-center text-accent-foreground mb-6">
                <ShieldCheck className="w-7 h-7 text-accent" />
              </div>
              <h3 className="text-2xl font-bold mb-3 font-heading">Secure Transactions</h3>
              <p className="text-muted-foreground leading-relaxed">
                Streamlined workflow with digital signatures and smart contracts for hassle-free and verifiable land leasing.
              </p>
            </div>
            
            <div className="p-8 rounded-3xl bg-white border border-border/50 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
              <div className="w-14 h-14 rounded-2xl bg-secondary flex items-center justify-center text-secondary-foreground mb-6">
                <TrendingUp className="w-7 h-7" />
              </div>
              <h3 className="text-2xl font-bold mb-3 font-heading">Data-Driven Insights</h3>
              <p className="text-muted-foreground leading-relaxed">
                Make informed decisions with crop yield predictions, historical data, and market valuation tools built-in.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
