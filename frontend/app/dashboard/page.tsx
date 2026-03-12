import { User, Settings, Heart, FileText } from "lucide-react";

export default function DashboardPage() {
  return (
    <div className="container mx-auto px-4 py-8 flex-1">
      <h1 className="text-3xl font-heading font-bold mb-8">User Dashboard</h1>
      
      <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
        {/* Sidebar Nav */}
        <div className="flex flex-col gap-2">
           <button className="flex items-center gap-3 px-4 py-3 bg-secondary text-secondary-foreground rounded-lg font-medium text-left">
              <User className="w-5 h-5" /> Profile Overview
           </button>
           <button className="flex items-center gap-3 px-4 py-3 hover:bg-muted rounded-lg font-medium text-left transition-colors text-muted-foreground">
              <Heart className="w-5 h-5" /> Saved Properties
           </button>
           <button className="flex items-center gap-3 px-4 py-3 hover:bg-muted rounded-lg font-medium text-left transition-colors text-muted-foreground">
              <FileText className="w-5 h-5" /> My Leases
           </button>
           <button className="flex items-center gap-3 px-4 py-3 hover:bg-muted rounded-lg font-medium text-left transition-colors text-muted-foreground mt-4 border-t border-border pt-6">
              <Settings className="w-5 h-5" /> Account Settings
           </button>
        </div>
        
        {/* Main Content Area */}
        <div className="md:col-span-3 border border-border rounded-xl p-8 bg-card text-card-foreground">
           <h2 className="text-2xl font-bold mb-6">Welcome Back</h2>
           <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
              <div className="p-4 rounded-lg bg-primary/5 border border-primary/20">
                 <p className="text-sm text-muted-foreground mb-1">Active Leases</p>
                 <p className="text-3xl font-bold text-primary">0</p>
              </div>
              <div className="p-4 rounded-lg bg-accent/5 border border-accent/20">
                 <p className="text-sm text-muted-foreground mb-1">Saved Properties</p>
                 <p className="text-3xl font-bold text-accent">3</p>
              </div>
              <div className="p-4 rounded-lg bg-secondary border border-secondary/20">
                 <p className="text-sm text-muted-foreground mb-1">Pending Inquiries</p>
                 <p className="text-3xl font-bold">1</p>
              </div>
           </div>
           
           <h3 className="text-lg font-semibold border-b border-border pb-2 mb-4">Recent Activity</h3>
           <p className="text-muted-foreground py-8 text-center italic border border-dashed border-border rounded-lg bg-muted/30">
             No recent activity to show.
           </p>
        </div>
      </div>
    </div>
  );
}
