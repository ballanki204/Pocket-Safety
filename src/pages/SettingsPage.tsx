import { useState } from "react";
import { Settings, Bell, Globe, Shield, Database, ChevronRight, ArrowLeft, Save } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

type SettingsSection = null | "notifications" | "localization" | "security" | "data";

const SettingsPage = () => {
  const [activeSection, setActiveSection] = useState<SettingsSection>(null);
  const { toast } = useToast();

  const handleSave = () => {
    toast({ title: "Settings saved", description: "Your preferences have been updated." });
  };

  const sections = [
    { id: "notifications" as const, icon: Bell, title: "Notifications", desc: "Configure email, SMS, and push notification preferences" },
    { id: "localization" as const, icon: Globe, title: "Localization", desc: "Timezone, language, and regional settings" },
    { id: "security" as const, icon: Shield, title: "Security", desc: "Password policies, session management, 2FA settings" },
    { id: "data" as const, icon: Database, title: "Data Management", desc: "Backup, export, and data retention policies" },
  ];

  const inputClass = "h-9 w-full rounded-lg border border-input bg-background px-3 text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring";
  const selectClass = "h-9 w-full rounded-lg border border-input bg-background px-3 text-sm focus:outline-none focus:ring-2 focus:ring-ring";

  if (activeSection) {
    return (
      <div className="space-y-6 max-w-3xl">
        <button onClick={() => setActiveSection(null)} className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors"><ArrowLeft className="h-4 w-4" /> Back to Settings</button>
        
        {activeSection === "notifications" && (
          <div className="space-y-6">
            <h1 className="text-2xl font-bold text-foreground flex items-center gap-2"><Bell className="h-6 w-6 text-accent" /> Notifications</h1>
            <div className="rounded-xl border border-border bg-card p-6 shadow-card space-y-5">
              <h3 className="text-sm font-bold text-card-foreground">Email Notifications</h3>
              {["HIRA ticket updates", "Inventory low stock alerts", "Training deadline reminders", "Checklist submission notifications", "System announcements"].map(item => (
                <label key={item} className="flex items-center justify-between py-2 border-b border-border last:border-0">
                  <span className="text-sm text-card-foreground">{item}</span>
                  <input type="checkbox" defaultChecked className="rounded border-input h-4 w-4" />
                </label>
              ))}
              <h3 className="text-sm font-bold text-card-foreground pt-2">Push Notifications</h3>
              {["Critical risk alerts", "Overdue task reminders", "New assignment notifications"].map(item => (
                <label key={item} className="flex items-center justify-between py-2 border-b border-border last:border-0">
                  <span className="text-sm text-card-foreground">{item}</span>
                  <input type="checkbox" defaultChecked className="rounded border-input h-4 w-4" />
                </label>
              ))}
              <button onClick={handleSave} className="gradient-accent text-accent-foreground px-4 py-2 rounded-lg text-sm font-semibold flex items-center gap-2 hover:opacity-90 transition-opacity"><Save className="h-4 w-4" /> Save Changes</button>
            </div>
          </div>
        )}

        {activeSection === "localization" && (
          <div className="space-y-6">
            <h1 className="text-2xl font-bold text-foreground flex items-center gap-2"><Globe className="h-6 w-6 text-accent" /> Localization</h1>
            <div className="rounded-xl border border-border bg-card p-6 shadow-card space-y-4">
              <div><label className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-1.5 block">Language</label><select defaultValue="en" className={selectClass}><option value="en">English</option><option value="hi">Hindi</option><option value="ta">Tamil</option><option value="te">Telugu</option></select></div>
              <div><label className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-1.5 block">Timezone</label><select defaultValue="ist" className={selectClass}><option value="ist">IST (UTC+5:30)</option><option value="utc">UTC</option><option value="est">EST (UTC-5)</option></select></div>
              <div><label className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-1.5 block">Date Format</label><select defaultValue="dd/mm/yyyy" className={selectClass}><option value="dd/mm/yyyy">DD/MM/YYYY</option><option value="mm/dd/yyyy">MM/DD/YYYY</option><option value="yyyy-mm-dd">YYYY-MM-DD</option></select></div>
              <button onClick={handleSave} className="gradient-accent text-accent-foreground px-4 py-2 rounded-lg text-sm font-semibold flex items-center gap-2 hover:opacity-90 transition-opacity"><Save className="h-4 w-4" /> Save Changes</button>
            </div>
          </div>
        )}

        {activeSection === "security" && (
          <div className="space-y-6">
            <h1 className="text-2xl font-bold text-foreground flex items-center gap-2"><Shield className="h-6 w-6 text-accent" /> Security</h1>
            <div className="rounded-xl border border-border bg-card p-6 shadow-card space-y-4">
              <div><label className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-1.5 block">Min Password Length</label><input type="number" defaultValue={8} min={6} className={inputClass} /></div>
              <div><label className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-1.5 block">Session Timeout (minutes)</label><input type="number" defaultValue={30} min={5} className={inputClass} /></div>
              <label className="flex items-center justify-between py-2"><span className="text-sm text-card-foreground">Require Two-Factor Authentication</span><input type="checkbox" className="rounded border-input h-4 w-4" /></label>
              <label className="flex items-center justify-between py-2"><span className="text-sm text-card-foreground">Force password change every 90 days</span><input type="checkbox" defaultChecked className="rounded border-input h-4 w-4" /></label>
              <button onClick={handleSave} className="gradient-accent text-accent-foreground px-4 py-2 rounded-lg text-sm font-semibold flex items-center gap-2 hover:opacity-90 transition-opacity"><Save className="h-4 w-4" /> Save Changes</button>
            </div>
          </div>
        )}

        {activeSection === "data" && (
          <div className="space-y-6">
            <h1 className="text-2xl font-bold text-foreground flex items-center gap-2"><Database className="h-6 w-6 text-accent" /> Data Management</h1>
            <div className="rounded-xl border border-border bg-card p-6 shadow-card space-y-4">
              <div><label className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-1.5 block">Data Retention Period</label><select defaultValue="365" className={selectClass}><option value="90">90 days</option><option value="180">180 days</option><option value="365">1 year</option><option value="730">2 years</option></select></div>
              <div className="flex gap-3">
                <button onClick={() => toast({ title: "Export started", description: "Your data export will be ready shortly." })} className="px-4 py-2 rounded-lg border border-border text-sm text-card-foreground hover:bg-muted transition-colors">Export All Data</button>
                <button onClick={() => toast({ title: "Backup initiated", description: "Database backup is in progress." })} className="px-4 py-2 rounded-lg border border-border text-sm text-card-foreground hover:bg-muted transition-colors">Create Backup</button>
              </div>
              <button onClick={handleSave} className="gradient-accent text-accent-foreground px-4 py-2 rounded-lg text-sm font-semibold flex items-center gap-2 hover:opacity-90 transition-opacity"><Save className="h-4 w-4" /> Save Changes</button>
            </div>
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="space-y-6 max-w-3xl">
      <div>
        <h1 className="text-2xl font-bold text-foreground flex items-center gap-2"><Settings className="h-6 w-6 text-accent" />Settings</h1>
        <p className="text-sm text-muted-foreground mt-1">Configure platform preferences and system settings</p>
      </div>
      <div className="space-y-4">
        {sections.map((item) => (
          <div key={item.id} onClick={() => setActiveSection(item.id)} className="rounded-xl border border-border bg-card p-5 shadow-card hover:shadow-card-hover transition-shadow cursor-pointer flex items-center gap-4 animate-fade-in">
            <div className="h-10 w-10 rounded-lg bg-accent/10 flex items-center justify-center shrink-0"><item.icon className="h-5 w-5 text-accent" /></div>
            <div className="flex-1"><h3 className="text-sm font-bold text-card-foreground">{item.title}</h3><p className="text-xs text-muted-foreground">{item.desc}</p></div>
            <ChevronRight className="h-4 w-4 text-muted-foreground" />
          </div>
        ))}
      </div>
    </div>
  );
};

export default SettingsPage;
