import { useState, useRef, useEffect } from "react";
import { Bell, Search, User, LogOut, Settings, ChevronDown, Clock, AlertTriangle, Package, GraduationCap } from "lucide-react";
import { useAuth } from "@/contexts/AuthContext";
import { useNavigate } from "react-router-dom";

const notifications = [
  { id: 1, icon: AlertTriangle, title: "New hazard reported", desc: "Exposed wiring near loading dock — Mumbai HQ", time: "12 min ago", color: "text-destructive" },
  { id: 2, icon: Package, title: "Low stock alert", desc: "CO2 Fire Extinguisher below minimum — Delhi", time: "28 min ago", color: "text-warning" },
  { id: 3, icon: GraduationCap, title: "Training overdue", desc: "5 employees haven't completed PPE course", time: "1 hr ago", color: "text-info" },
];

const AppHeader = () => {
  const [showNotif, setShowNotif] = useState(false);
  const [showProfile, setShowProfile] = useState(false);
  const notifRef = useRef<HTMLDivElement>(null);
  const profileRef = useRef<HTMLDivElement>(null);
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (notifRef.current && !notifRef.current.contains(e.target as Node)) setShowNotif(false);
      if (profileRef.current && !profileRef.current.contains(e.target as Node)) setShowProfile(false);
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  return (
    <header className="h-14 border-b border-border bg-card flex items-center justify-between px-6">
      <div className="flex items-center gap-3">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <input type="text" placeholder="Search modules, tickets, inventory..." className="h-9 w-80 rounded-lg border border-input bg-background pl-9 pr-4 text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring" />
        </div>
      </div>
      <div className="flex items-center gap-3">
        {/* Notifications */}
        <div className="relative" ref={notifRef}>
          <button onClick={() => { setShowNotif(!showNotif); setShowProfile(false); }} className="relative h-9 w-9 rounded-lg border border-border bg-background flex items-center justify-center hover:bg-muted transition-colors">
            <Bell className="h-4 w-4 text-muted-foreground" />
            <span className="absolute -top-1 -right-1 h-4 w-4 rounded-full bg-destructive text-destructive-foreground text-[10px] font-bold flex items-center justify-center">3</span>
          </button>
          {showNotif && (
            <div className="absolute right-0 top-11 w-80 rounded-xl border border-border bg-card shadow-lg z-50 animate-fade-in overflow-hidden">
              <div className="px-4 py-3 border-b border-border">
                <h3 className="text-sm font-bold text-card-foreground">Notifications</h3>
              </div>
              <div className="max-h-72 overflow-y-auto">
                {notifications.map((n) => (
                  <div key={n.id} className="px-4 py-3 border-b border-border last:border-0 hover:bg-muted/50 transition-colors cursor-pointer">
                    <div className="flex gap-3">
                      <div className="shrink-0 mt-0.5">
                        <n.icon className={`h-4 w-4 ${n.color}`} />
                      </div>
                      <div className="min-w-0">
                        <p className="text-sm font-medium text-card-foreground">{n.title}</p>
                        <p className="text-xs text-muted-foreground mt-0.5 truncate">{n.desc}</p>
                        <p className="text-[11px] text-muted-foreground mt-1 flex items-center gap-1"><Clock className="h-3 w-3" />{n.time}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
              <div className="px-4 py-2.5 border-t border-border">
                <button className="text-xs text-accent font-semibold hover:underline w-full text-center">View all notifications</button>
              </div>
            </div>
          )}
        </div>

        {/* Profile */}
        <div className="relative" ref={profileRef}>
          <button onClick={() => { setShowProfile(!showProfile); setShowNotif(false); }} className="flex items-center gap-2 rounded-lg border border-border bg-background px-3 py-1.5 hover:bg-muted transition-colors">
            <div className="h-7 w-7 rounded-full bg-primary flex items-center justify-center">
              <User className="h-4 w-4 text-primary-foreground" />
            </div>
            <div className="text-xs text-left">
              <p className="font-semibold text-foreground">{user?.name || "Admin User"}</p>
              <p className="text-muted-foreground">{user?.role || "Super Admin"}</p>
            </div>
            <ChevronDown className="h-3 w-3 text-muted-foreground" />
          </button>
          {showProfile && (
            <div className="absolute right-0 top-11 w-56 rounded-xl border border-border bg-card shadow-lg z-50 animate-fade-in overflow-hidden">
              <div className="px-4 py-3 border-b border-border">
                <p className="text-sm font-bold text-card-foreground">{user?.name || "Admin User"}</p>
                <p className="text-xs text-muted-foreground">{user?.email || "admin@pocketsafety.com"}</p>
              </div>
              <div className="py-1">
                <button onClick={() => { setShowProfile(false); navigate("/settings"); }} className="w-full px-4 py-2.5 text-sm text-card-foreground hover:bg-muted/50 flex items-center gap-2 transition-colors">
                  <Settings className="h-4 w-4 text-muted-foreground" /> Settings
                </button>
                <button onClick={() => { logout(); navigate("/login"); }} className="w-full px-4 py-2.5 text-sm text-destructive hover:bg-destructive/5 flex items-center gap-2 transition-colors">
                  <LogOut className="h-4 w-4" /> Sign Out
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};

export default AppHeader;
