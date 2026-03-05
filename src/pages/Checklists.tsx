import { useState } from "react";
import { ClipboardCheck, Plus, Search, Filter, CheckCircle2, Clock, XCircle, Eye } from "lucide-react";
import FormDialog from "@/components/FormDialog";
import { useToast } from "@/hooks/use-toast";

const initialChecklists = [
  { id: "CHK-0134", name: "Monthly Fire Extinguisher Inspection", branch: "Mumbai HQ", assignee: "Rahul S.", dueDate: "2026-03-10", items: 24, completed: 24, status: "Submitted", checkItems: ["Check pressure gauge", "Verify seal integrity", "Inspect hose condition", "Check mounting bracket"] },
  { id: "CHK-0133", name: "Emergency Exit Compliance Check", branch: "Delhi Branch", assignee: "Priya M.", dueDate: "2026-03-08", items: 18, completed: 12, status: "In Progress", checkItems: ["Verify exit signage illumination", "Check door mechanism", "Clear obstruction check", "Emergency lighting test"] },
  { id: "CHK-0132", name: "Electrical Safety Audit", branch: "Chennai Site", assignee: "Suresh R.", dueDate: "2026-03-05", items: 32, completed: 0, status: "Pending", checkItems: ["Panel inspection", "Wiring condition", "Grounding verification", "Circuit breaker test"] },
  { id: "CHK-0131", name: "PPE Condition Assessment", branch: "Pune Factory", assignee: "Amit K.", dueDate: "2026-03-03", items: 15, completed: 15, status: "Approved", checkItems: ["Helmet integrity check", "Glove condition", "Boot inspection", "Vest visibility check"] },
  { id: "CHK-0130", name: "Fire Hydrant Flow Test", branch: "Hyderabad", assignee: "Kiran V.", dueDate: "2026-03-01", items: 10, completed: 10, status: "Approved", checkItems: ["Water pressure test", "Valve operation", "Hose connection check", "Nozzle inspection"] },
  { id: "CHK-0129", name: "Smoke Detector Functionality Test", branch: "Mumbai HQ", assignee: "Neha D.", dueDate: "2026-02-28", items: 20, completed: 8, status: "Non-Compliant", checkItems: ["Battery level check", "Sensor sensitivity test", "Alarm sound test", "Wiring inspection"] },
];

const statusConfig: Record<string, { color: string; icon: typeof CheckCircle2 }> = {
  Approved: { color: "bg-success/10 text-success", icon: CheckCircle2 },
  Submitted: { color: "bg-info/10 text-info", icon: Clock },
  "In Progress": { color: "bg-accent/10 text-accent", icon: Clock },
  Pending: { color: "bg-muted text-muted-foreground", icon: Clock },
  "Non-Compliant": { color: "bg-destructive/10 text-destructive", icon: XCircle },
};

const Checklists = () => {
  const [checklists, setChecklists] = useState(initialChecklists);
  const [showAdd, setShowAdd] = useState(false);
  const [showView, setShowView] = useState<typeof initialChecklists[0] | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [filterStatus, setFilterStatus] = useState<string | null>(null);
  const [showFilter, setShowFilter] = useState(false);
  const { toast } = useToast();
  const [form, setForm] = useState({ name: "", branch: "Mumbai HQ", assignee: "", dueDate: "", itemCount: "10" });

  const filteredChecklists = checklists.filter(c => {
    const matchSearch = !searchQuery || c.name.toLowerCase().includes(searchQuery.toLowerCase());
    const matchFilter = !filterStatus || c.status === filterStatus;
    return matchSearch && matchFilter;
  });

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    const newCl = { id: `CHK-${String(checklists.length + 128).padStart(4, "0")}`, name: form.name, branch: form.branch, assignee: form.assignee, dueDate: form.dueDate, items: parseInt(form.itemCount), completed: 0, status: "Pending", checkItems: ["Item 1", "Item 2", "Item 3", "Item 4"] };
    setChecklists([newCl, ...checklists]);
    setShowAdd(false);
    setForm({ name: "", branch: "Mumbai HQ", assignee: "", dueDate: "", itemCount: "10" });
    toast({ title: "Checklist created", description: `${newCl.id} has been created.` });
  };

  const inputClass = "h-9 w-full rounded-lg border border-input bg-background px-3 text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring";
  const selectClass = "h-9 w-full rounded-lg border border-input bg-background px-3 text-sm focus:outline-none focus:ring-2 focus:ring-ring";

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-foreground flex items-center gap-2"><ClipboardCheck className="h-6 w-6 text-accent" />Compliance Checklists</h1>
          <p className="text-sm text-muted-foreground mt-1">Manage safety inspections and compliance verification</p>
        </div>
        <button onClick={() => setShowAdd(true)} className="gradient-accent text-accent-foreground px-4 py-2.5 rounded-lg text-sm font-semibold flex items-center gap-2 hover:opacity-90 transition-opacity"><Plus className="h-4 w-4" /> New Checklist</button>
      </div>

      <div className="flex items-center gap-3">
        <div className="relative flex-1 max-w-sm"><Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" /><input value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} className="h-9 w-full rounded-lg border border-input bg-card pl-9 pr-4 text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring" placeholder="Search checklists..." /></div>
        <div className="relative">
          <button onClick={() => setShowFilter(!showFilter)} className="h-9 px-3 rounded-lg border border-border bg-card text-sm text-muted-foreground flex items-center gap-2 hover:bg-muted transition-colors"><Filter className="h-3.5 w-3.5" /> Filter</button>
          {showFilter && (
            <div className="absolute top-10 right-0 w-40 rounded-lg border border-border bg-card shadow-lg z-50 py-1 animate-fade-in">
              {[null, "Pending", "In Progress", "Submitted", "Approved", "Non-Compliant"].map(s => <button key={s || "all"} onClick={() => { setFilterStatus(s); setShowFilter(false); }} className={`w-full px-3 py-2 text-sm text-left hover:bg-muted ${filterStatus === s ? "text-accent font-semibold" : "text-card-foreground"}`}>{s || "All"}</button>)}
            </div>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {filteredChecklists.map((cl) => {
          const config = statusConfig[cl.status];
          const progress = Math.round((cl.completed / cl.items) * 100);
          return (
            <div key={cl.id} className="rounded-xl border border-border bg-card p-5 shadow-card hover:shadow-card-hover transition-shadow animate-fade-in cursor-pointer" onClick={() => setShowView(cl)}>
              <div className="flex items-start justify-between mb-3">
                <div><span className="font-mono-data text-xs font-semibold text-accent">{cl.id}</span><h3 className="text-sm font-bold text-card-foreground mt-1">{cl.name}</h3></div>
                <span className={`text-[11px] font-semibold px-2.5 py-1 rounded-full flex items-center gap-1 ${config.color}`}><config.icon className="h-3 w-3" />{cl.status}</span>
              </div>
              <div className="flex items-center gap-4 text-xs text-muted-foreground mb-4"><span>{cl.branch}</span><span>•</span><span>{cl.assignee}</span><span>•</span><span>Due: {cl.dueDate}</span></div>
              <div className="space-y-1.5">
                <div className="flex justify-between text-xs"><span className="text-muted-foreground">Progress</span><span className="font-mono-data font-semibold text-card-foreground">{cl.completed}/{cl.items} items</span></div>
                <div className="h-2 w-full rounded-full bg-muted overflow-hidden"><div className="h-full rounded-full transition-all duration-500" style={{ width: `${progress}%`, backgroundColor: progress === 100 ? "hsl(142, 72%, 29%)" : progress >= 50 ? "hsl(36, 100%, 50%)" : "hsl(220, 9%, 46%)" }} /></div>
              </div>
            </div>
          );
        })}
      </div>

      <FormDialog open={showAdd} onClose={() => setShowAdd(false)} title="New Checklist">
        <form onSubmit={handleAdd} className="space-y-4">
          <div><label className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-1.5 block">Checklist Name</label><input value={form.name} onChange={(e) => setForm({...form, name: e.target.value})} required className={inputClass} placeholder="e.g. Monthly Fire Extinguisher Inspection" /></div>
          <div className="grid grid-cols-2 gap-3">
            <div><label className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-1.5 block">Branch</label><select value={form.branch} onChange={(e) => setForm({...form, branch: e.target.value})} className={selectClass}><option>Mumbai HQ</option><option>Delhi Branch</option><option>Chennai Site</option><option>Pune Factory</option><option>Hyderabad</option></select></div>
            <div><label className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-1.5 block">Assignee</label><input value={form.assignee} onChange={(e) => setForm({...form, assignee: e.target.value})} required className={inputClass} placeholder="Name" /></div>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div><label className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-1.5 block">Due Date</label><input type="date" value={form.dueDate} onChange={(e) => setForm({...form, dueDate: e.target.value})} required className={inputClass} /></div>
            <div><label className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-1.5 block">Items Count</label><input type="number" value={form.itemCount} onChange={(e) => setForm({...form, itemCount: e.target.value})} required min="1" className={inputClass} /></div>
          </div>
          <div className="flex gap-3 justify-end pt-2">
            <button type="button" onClick={() => setShowAdd(false)} className="px-4 py-2 rounded-lg border border-border text-sm text-muted-foreground hover:bg-muted transition-colors">Cancel</button>
            <button type="submit" className="px-4 py-2 gradient-accent text-accent-foreground rounded-lg text-sm font-semibold hover:opacity-90 transition-opacity">Create Checklist</button>
          </div>
        </form>
      </FormDialog>

      <FormDialog open={!!showView} onClose={() => setShowView(null)} title={showView?.name || ""}>
        {showView && (
          <div className="space-y-4">
            <div className="flex items-center gap-2"><span className="font-mono-data text-xs font-semibold text-accent">{showView.id}</span><span className={`text-[11px] font-semibold px-2.5 py-1 rounded-full flex items-center gap-1 ${statusConfig[showView.status].color}`}>{showView.status}</span></div>
            <div className="grid grid-cols-2 gap-4">
              <div><label className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Branch</label><p className="text-sm text-card-foreground mt-1">{showView.branch}</p></div>
              <div><label className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Assignee</label><p className="text-sm text-card-foreground mt-1">{showView.assignee}</p></div>
              <div><label className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Due Date</label><p className="text-sm font-mono-data text-card-foreground mt-1">{showView.dueDate}</p></div>
              <div><label className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Progress</label><p className="text-sm font-mono-data text-card-foreground mt-1">{showView.completed}/{showView.items} items</p></div>
            </div>
            <div>
              <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-2 block">Checklist Items</label>
              <div className="space-y-2">
                {showView.checkItems.map((item, i) => (
                  <div key={i} className="flex items-center gap-3 rounded-lg border border-border bg-background p-3">
                    <div className={`h-5 w-5 rounded border-2 flex items-center justify-center shrink-0 ${i < showView.completed ? "bg-success border-success" : "border-input"}`}>
                      {i < showView.completed && <CheckCircle2 className="h-3 w-3 text-success-foreground" />}
                    </div>
                    <span className={`text-sm ${i < showView.completed ? "text-muted-foreground line-through" : "text-card-foreground"}`}>{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </FormDialog>
    </div>
  );
};

export default Checklists;
