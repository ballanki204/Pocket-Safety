import { useState } from "react";
import { AlertTriangle, Plus, Filter, Search, Eye, Edit, Clock, X } from "lucide-react";
import FormDialog from "@/components/FormDialog";
import { useToast } from "@/hooks/use-toast";

const initialTickets = [
  { id: "HIRA-0042", title: "Exposed electrical wiring near loading dock", category: "Electrical", risk: "High", branch: "Mumbai HQ", assignee: "Rahul S.", status: "Open", date: "2026-03-04" },
  { id: "HIRA-0041", title: "Missing fire extinguisher in Block C corridor", category: "Fire", risk: "Critical", branch: "Pune Factory", assignee: "Amit K.", status: "Escalated", date: "2026-03-03" },
  { id: "HIRA-0040", title: "Wet floor without warning signage", category: "Slip/Fall", risk: "Medium", branch: "Delhi Branch", assignee: "Priya M.", status: "In Progress", date: "2026-03-02" },
  { id: "HIRA-0039", title: "Blocked emergency exit in warehouse", category: "Egress", risk: "High", branch: "Chennai Site", assignee: "Suresh R.", status: "Open", date: "2026-03-01" },
  { id: "HIRA-0038", title: "Chemical spill near storage area", category: "Chemical", risk: "Critical", branch: "Hyderabad", assignee: "Kiran V.", status: "Closed", date: "2026-02-28" },
  { id: "HIRA-0037", title: "Faulty smoke detector on 3rd floor", category: "Fire", risk: "Medium", branch: "Mumbai HQ", assignee: "Neha D.", status: "Closed", date: "2026-02-27" },
];

const riskColors: Record<string, string> = {
  Low: "bg-success/10 text-success",
  Medium: "bg-warning/10 text-warning",
  High: "bg-destructive/10 text-destructive",
  Critical: "bg-destructive/20 text-destructive font-bold",
};

const statusColors: Record<string, string> = {
  Open: "bg-info/10 text-info",
  "In Progress": "bg-accent/10 text-accent",
  Escalated: "bg-destructive/10 text-destructive",
  Closed: "bg-success/10 text-success",
};

const HIRA = () => {
  const [tickets, setTickets] = useState(initialTickets);
  const [showAdd, setShowAdd] = useState(false);
  const [showView, setShowView] = useState<typeof initialTickets[0] | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [filterStatus, setFilterStatus] = useState<string | null>(null);
  const [showFilter, setShowFilter] = useState(false);
  const { toast } = useToast();
  const [form, setForm] = useState({ title: "", category: "Electrical", risk: "Medium", branch: "Mumbai HQ", assignee: "", description: "" });

  const filteredTickets = tickets.filter(t => {
    const matchSearch = !searchQuery || t.title.toLowerCase().includes(searchQuery.toLowerCase()) || t.id.toLowerCase().includes(searchQuery.toLowerCase());
    const matchFilter = !filterStatus || t.status === filterStatus;
    return matchSearch && matchFilter;
  });

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    const newTicket = {
      id: `HIRA-${String(tickets.length + 36).padStart(4, "0")}`,
      ...form,
      status: "Open",
      date: new Date().toISOString().split("T")[0],
    };
    setTickets([newTicket, ...tickets]);
    setShowAdd(false);
    setForm({ title: "", category: "Electrical", risk: "Medium", branch: "Mumbai HQ", assignee: "", description: "" });
    toast({ title: "Ticket created", description: `${newTicket.id} has been created.` });
  };

  const inputClass = "h-9 w-full rounded-lg border border-input bg-background px-3 text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring";
  const selectClass = "h-9 w-full rounded-lg border border-input bg-background px-3 text-sm focus:outline-none focus:ring-2 focus:ring-ring";

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-foreground flex items-center gap-2">
            <AlertTriangle className="h-6 w-6 text-accent" />
            Hazard Identification & Risk Assessment
          </h1>
          <p className="text-sm text-muted-foreground mt-1">Manage hazard tickets, risk assessments, and corrective actions</p>
        </div>
        <button onClick={() => setShowAdd(true)} className="gradient-accent text-accent-foreground px-4 py-2.5 rounded-lg text-sm font-semibold flex items-center gap-2 hover:opacity-90 transition-opacity">
          <Plus className="h-4 w-4" /> New Ticket
        </button>
      </div>

      {/* Filters */}
      <div className="flex items-center gap-3">
        <div className="relative flex-1 max-w-sm">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <input value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} className="h-9 w-full rounded-lg border border-input bg-card pl-9 pr-4 text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring" placeholder="Search tickets..." />
        </div>
        <div className="relative">
          <button onClick={() => setShowFilter(!showFilter)} className="h-9 px-3 rounded-lg border border-border bg-card text-sm text-muted-foreground flex items-center gap-2 hover:bg-muted transition-colors">
            <Filter className="h-3.5 w-3.5" /> Filter {filterStatus && `(${filterStatus})`}
          </button>
          {showFilter && (
            <div className="absolute top-10 right-0 w-40 rounded-lg border border-border bg-card shadow-lg z-50 py-1 animate-fade-in">
              {[null, "Open", "In Progress", "Escalated", "Closed"].map((s) => (
                <button key={s || "all"} onClick={() => { setFilterStatus(s); setShowFilter(false); }} className={`w-full px-3 py-2 text-sm text-left hover:bg-muted transition-colors ${filterStatus === s ? "text-accent font-semibold" : "text-card-foreground"}`}>
                  {s || "All"}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Table */}
      <div className="rounded-xl border border-border bg-card shadow-card overflow-hidden animate-fade-in">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-border bg-muted/50">
              <th className="text-left px-4 py-3 font-semibold text-muted-foreground text-xs uppercase tracking-wider">ID</th>
              <th className="text-left px-4 py-3 font-semibold text-muted-foreground text-xs uppercase tracking-wider">Title</th>
              <th className="text-left px-4 py-3 font-semibold text-muted-foreground text-xs uppercase tracking-wider">Risk</th>
              <th className="text-left px-4 py-3 font-semibold text-muted-foreground text-xs uppercase tracking-wider">Branch</th>
              <th className="text-left px-4 py-3 font-semibold text-muted-foreground text-xs uppercase tracking-wider">Assignee</th>
              <th className="text-left px-4 py-3 font-semibold text-muted-foreground text-xs uppercase tracking-wider">Status</th>
              <th className="text-left px-4 py-3 font-semibold text-muted-foreground text-xs uppercase tracking-wider">Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredTickets.map((t) => (
              <tr key={t.id} className="border-b border-border last:border-0 hover:bg-muted/30 transition-colors">
                <td className="px-4 py-3 font-mono-data font-semibold text-accent">{t.id}</td>
                <td className="px-4 py-3 text-card-foreground font-medium max-w-xs truncate">{t.title}</td>
                <td className="px-4 py-3"><span className={`text-[11px] font-semibold px-2.5 py-1 rounded-full ${riskColors[t.risk]}`}>{t.risk}</span></td>
                <td className="px-4 py-3 text-muted-foreground">{t.branch}</td>
                <td className="px-4 py-3 text-card-foreground">{t.assignee}</td>
                <td className="px-4 py-3"><span className={`text-[11px] font-semibold px-2.5 py-1 rounded-full ${statusColors[t.status]}`}>{t.status}</span></td>
                <td className="px-4 py-3">
                  <div className="flex items-center gap-1.5">
                    <button onClick={() => setShowView(t)} className="h-7 w-7 rounded-md border border-border flex items-center justify-center hover:bg-muted transition-colors"><Eye className="h-3.5 w-3.5 text-muted-foreground" /></button>
                    <button onClick={() => { setForm({ title: t.title, category: t.category, risk: t.risk, branch: t.branch, assignee: t.assignee, description: "" }); setShowAdd(true); }} className="h-7 w-7 rounded-md border border-border flex items-center justify-center hover:bg-muted transition-colors"><Edit className="h-3.5 w-3.5 text-muted-foreground" /></button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Add Dialog */}
      <FormDialog open={showAdd} onClose={() => setShowAdd(false)} title="New HIRA Ticket">
        <form onSubmit={handleAdd} className="space-y-4">
          <div><label className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-1.5 block">Title</label><input value={form.title} onChange={(e) => setForm({...form, title: e.target.value})} required className={inputClass} placeholder="Describe the hazard..." /></div>
          <div className="grid grid-cols-2 gap-3">
            <div><label className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-1.5 block">Category</label><select value={form.category} onChange={(e) => setForm({...form, category: e.target.value})} className={selectClass}><option>Electrical</option><option>Fire</option><option>Chemical</option><option>Slip/Fall</option><option>Egress</option><option>Structural</option></select></div>
            <div><label className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-1.5 block">Risk Level</label><select value={form.risk} onChange={(e) => setForm({...form, risk: e.target.value})} className={selectClass}><option>Low</option><option>Medium</option><option>High</option><option>Critical</option></select></div>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div><label className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-1.5 block">Branch</label><select value={form.branch} onChange={(e) => setForm({...form, branch: e.target.value})} className={selectClass}><option>Mumbai HQ</option><option>Delhi Branch</option><option>Chennai Site</option><option>Pune Factory</option><option>Hyderabad</option></select></div>
            <div><label className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-1.5 block">Assignee</label><input value={form.assignee} onChange={(e) => setForm({...form, assignee: e.target.value})} required className={inputClass} placeholder="Name" /></div>
          </div>
          <div><label className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-1.5 block">Description</label><textarea value={form.description} onChange={(e) => setForm({...form, description: e.target.value})} rows={3} className="w-full rounded-lg border border-input bg-background px-3 py-2 text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring resize-none" placeholder="Additional details..." /></div>
          <div className="flex gap-3 justify-end pt-2">
            <button type="button" onClick={() => setShowAdd(false)} className="px-4 py-2 rounded-lg border border-border text-sm text-muted-foreground hover:bg-muted transition-colors">Cancel</button>
            <button type="submit" className="px-4 py-2 gradient-accent text-accent-foreground rounded-lg text-sm font-semibold hover:opacity-90 transition-opacity">Create Ticket</button>
          </div>
        </form>
      </FormDialog>

      {/* View Dialog */}
      <FormDialog open={!!showView} onClose={() => setShowView(null)} title={showView?.id || ""}>
        {showView && (
          <div className="space-y-4">
            <div><label className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Title</label><p className="text-sm text-card-foreground mt-1">{showView.title}</p></div>
            <div className="grid grid-cols-2 gap-4">
              <div><label className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Category</label><p className="text-sm text-card-foreground mt-1">{showView.category}</p></div>
              <div><label className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Risk Level</label><p className="mt-1"><span className={`text-[11px] font-semibold px-2.5 py-1 rounded-full ${riskColors[showView.risk]}`}>{showView.risk}</span></p></div>
              <div><label className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Branch</label><p className="text-sm text-card-foreground mt-1">{showView.branch}</p></div>
              <div><label className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Assignee</label><p className="text-sm text-card-foreground mt-1">{showView.assignee}</p></div>
              <div><label className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Status</label><p className="mt-1"><span className={`text-[11px] font-semibold px-2.5 py-1 rounded-full ${statusColors[showView.status]}`}>{showView.status}</span></p></div>
              <div><label className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Date</label><p className="text-sm font-mono-data text-card-foreground mt-1">{showView.date}</p></div>
            </div>
          </div>
        )}
      </FormDialog>
    </div>
  );
};

export default HIRA;
