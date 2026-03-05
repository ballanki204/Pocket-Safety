import { useState } from "react";
import { Package, Plus, Search, Filter, AlertCircle, Eye } from "lucide-react";
import FormDialog from "@/components/FormDialog";
import { useToast } from "@/hooks/use-toast";

const initialItems = [
  { id: "FE-001", name: "ABC Fire Extinguisher (5kg)", category: "Fire Extinguisher", branch: "Mumbai HQ", stock: 45, minStock: 20, expiry: "2026-08-15", status: "In Stock" },
  { id: "FE-002", name: "CO2 Fire Extinguisher (2kg)", category: "Fire Extinguisher", branch: "Delhi Branch", stock: 8, minStock: 15, expiry: "2026-04-10", status: "Low Stock" },
  { id: "PPE-001", name: "Safety Helmet (Yellow)", category: "PPE", branch: "Chennai Site", stock: 120, minStock: 50, expiry: "N/A", status: "In Stock" },
  { id: "PPE-002", name: "Heat Resistant Gloves", category: "PPE", branch: "Pune Factory", stock: 5, minStock: 30, expiry: "2026-12-01", status: "Low Stock" },
  { id: "FH-001", name: "Fire Hydrant Hose (30m)", category: "Fire Hydrant", branch: "Hyderabad", stock: 12, minStock: 5, expiry: "N/A", status: "In Stock" },
  { id: "DET-001", name: "Smoke Detector Unit", category: "Detection", branch: "Mumbai HQ", stock: 0, minStock: 10, expiry: "2026-06-20", status: "Out of Stock" },
];

const statusColors: Record<string, string> = {
  "In Stock": "bg-success/10 text-success",
  "Low Stock": "bg-warning/10 text-warning",
  "Out of Stock": "bg-destructive/10 text-destructive",
};

const Inventory = () => {
  const [items, setItems] = useState(initialItems);
  const [showAdd, setShowAdd] = useState(false);
  const [showView, setShowView] = useState<typeof initialItems[0] | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [filterCat, setFilterCat] = useState<string | null>(null);
  const [showFilter, setShowFilter] = useState(false);
  const { toast } = useToast();
  const [form, setForm] = useState({ name: "", category: "Fire Extinguisher", branch: "Mumbai HQ", stock: "", minStock: "", expiry: "" });

  const filteredItems = items.filter(i => {
    const matchSearch = !searchQuery || i.name.toLowerCase().includes(searchQuery.toLowerCase()) || i.id.toLowerCase().includes(searchQuery.toLowerCase());
    const matchFilter = !filterCat || i.category === filterCat;
    return matchSearch && matchFilter;
  });

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    const stock = parseInt(form.stock);
    const minStock = parseInt(form.minStock);
    const status = stock === 0 ? "Out of Stock" : stock < minStock ? "Low Stock" : "In Stock";
    const prefix = form.category === "PPE" ? "PPE" : form.category === "Fire Extinguisher" ? "FE" : form.category === "Fire Hydrant" ? "FH" : "DET";
    const newItem = { id: `${prefix}-${String(items.length + 1).padStart(3, "0")}`, name: form.name, category: form.category, branch: form.branch, stock, minStock, expiry: form.expiry || "N/A", status };
    setItems([newItem, ...items]);
    setShowAdd(false);
    setForm({ name: "", category: "Fire Extinguisher", branch: "Mumbai HQ", stock: "", minStock: "", expiry: "" });
    toast({ title: "Item added", description: `${newItem.id} added to inventory.` });
  };

  const inputClass = "h-9 w-full rounded-lg border border-input bg-background px-3 text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring";
  const selectClass = "h-9 w-full rounded-lg border border-input bg-background px-3 text-sm focus:outline-none focus:ring-2 focus:ring-ring";
  const categories = ["Fire Extinguisher", "PPE", "Fire Hydrant", "Detection"];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-foreground flex items-center gap-2"><Package className="h-6 w-6 text-accent" />Fire Safety Inventory</h1>
          <p className="text-sm text-muted-foreground mt-1">Track PPE, fire equipment, and safety assets across branches</p>
        </div>
        <button onClick={() => setShowAdd(true)} className="gradient-accent text-accent-foreground px-4 py-2.5 rounded-lg text-sm font-semibold flex items-center gap-2 hover:opacity-90 transition-opacity"><Plus className="h-4 w-4" /> Add Item</button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="rounded-xl border border-border bg-card p-4 shadow-card"><p className="text-xs text-muted-foreground uppercase tracking-wider">Total Items</p><p className="text-xl font-bold font-mono-data text-card-foreground mt-1">{items.length}</p></div>
        <div className="rounded-xl border border-border bg-card p-4 shadow-card"><p className="text-xs text-muted-foreground uppercase tracking-wider flex items-center gap-1"><AlertCircle className="h-3 w-3 text-warning" /> Low Stock Alerts</p><p className="text-xl font-bold font-mono-data text-warning mt-1">{items.filter(i => i.status === "Low Stock").length}</p></div>
        <div className="rounded-xl border border-border bg-card p-4 shadow-card"><p className="text-xs text-muted-foreground uppercase tracking-wider">Out of Stock</p><p className="text-xl font-bold font-mono-data text-destructive mt-1">{items.filter(i => i.status === "Out of Stock").length}</p></div>
      </div>

      <div className="flex items-center gap-3">
        <div className="relative flex-1 max-w-sm">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <input value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} className="h-9 w-full rounded-lg border border-input bg-card pl-9 pr-4 text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring" placeholder="Search inventory..." />
        </div>
        <div className="relative">
          <button onClick={() => setShowFilter(!showFilter)} className="h-9 px-3 rounded-lg border border-border bg-card text-sm text-muted-foreground flex items-center gap-2 hover:bg-muted transition-colors"><Filter className="h-3.5 w-3.5" /> Filter</button>
          {showFilter && (
            <div className="absolute top-10 right-0 w-40 rounded-lg border border-border bg-card shadow-lg z-50 py-1 animate-fade-in">
              <button onClick={() => { setFilterCat(null); setShowFilter(false); }} className={`w-full px-3 py-2 text-sm text-left hover:bg-muted ${!filterCat ? "text-accent font-semibold" : "text-card-foreground"}`}>All</button>
              {categories.map(c => <button key={c} onClick={() => { setFilterCat(c); setShowFilter(false); }} className={`w-full px-3 py-2 text-sm text-left hover:bg-muted ${filterCat === c ? "text-accent font-semibold" : "text-card-foreground"}`}>{c}</button>)}
            </div>
          )}
        </div>
      </div>

      <div className="rounded-xl border border-border bg-card shadow-card overflow-hidden animate-fade-in">
        <table className="w-full text-sm">
          <thead><tr className="border-b border-border bg-muted/50">
            <th className="text-left px-4 py-3 font-semibold text-muted-foreground text-xs uppercase tracking-wider">Code</th>
            <th className="text-left px-4 py-3 font-semibold text-muted-foreground text-xs uppercase tracking-wider">Item Name</th>
            <th className="text-left px-4 py-3 font-semibold text-muted-foreground text-xs uppercase tracking-wider">Category</th>
            <th className="text-left px-4 py-3 font-semibold text-muted-foreground text-xs uppercase tracking-wider">Branch</th>
            <th className="text-left px-4 py-3 font-semibold text-muted-foreground text-xs uppercase tracking-wider">Stock</th>
            <th className="text-left px-4 py-3 font-semibold text-muted-foreground text-xs uppercase tracking-wider">Expiry</th>
            <th className="text-left px-4 py-3 font-semibold text-muted-foreground text-xs uppercase tracking-wider">Status</th>
            <th className="text-left px-4 py-3 font-semibold text-muted-foreground text-xs uppercase tracking-wider">Actions</th>
          </tr></thead>
          <tbody>
            {filteredItems.map((item) => (
              <tr key={item.id} className="border-b border-border last:border-0 hover:bg-muted/30 transition-colors">
                <td className="px-4 py-3 font-mono-data font-semibold text-accent">{item.id}</td>
                <td className="px-4 py-3 text-card-foreground font-medium">{item.name}</td>
                <td className="px-4 py-3 text-muted-foreground">{item.category}</td>
                <td className="px-4 py-3 text-muted-foreground">{item.branch}</td>
                <td className="px-4 py-3 font-mono-data text-card-foreground">{item.stock}</td>
                <td className="px-4 py-3 text-muted-foreground font-mono-data text-xs">{item.expiry}</td>
                <td className="px-4 py-3"><span className={`text-[11px] font-semibold px-2.5 py-1 rounded-full ${statusColors[item.status]}`}>{item.status}</span></td>
                <td className="px-4 py-3"><button onClick={() => setShowView(item)} className="h-7 w-7 rounded-md border border-border flex items-center justify-center hover:bg-muted transition-colors"><Eye className="h-3.5 w-3.5 text-muted-foreground" /></button></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <FormDialog open={showAdd} onClose={() => setShowAdd(false)} title="Add Inventory Item">
        <form onSubmit={handleAdd} className="space-y-4">
          <div><label className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-1.5 block">Item Name</label><input value={form.name} onChange={(e) => setForm({...form, name: e.target.value})} required className={inputClass} placeholder="e.g. ABC Fire Extinguisher (5kg)" /></div>
          <div className="grid grid-cols-2 gap-3">
            <div><label className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-1.5 block">Category</label><select value={form.category} onChange={(e) => setForm({...form, category: e.target.value})} className={selectClass}>{categories.map(c => <option key={c}>{c}</option>)}</select></div>
            <div><label className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-1.5 block">Branch</label><select value={form.branch} onChange={(e) => setForm({...form, branch: e.target.value})} className={selectClass}><option>Mumbai HQ</option><option>Delhi Branch</option><option>Chennai Site</option><option>Pune Factory</option><option>Hyderabad</option></select></div>
          </div>
          <div className="grid grid-cols-3 gap-3">
            <div><label className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-1.5 block">Stock</label><input type="number" value={form.stock} onChange={(e) => setForm({...form, stock: e.target.value})} required min="0" className={inputClass} /></div>
            <div><label className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-1.5 block">Min Stock</label><input type="number" value={form.minStock} onChange={(e) => setForm({...form, minStock: e.target.value})} required min="0" className={inputClass} /></div>
            <div><label className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-1.5 block">Expiry</label><input type="date" value={form.expiry} onChange={(e) => setForm({...form, expiry: e.target.value})} className={inputClass} /></div>
          </div>
          <div className="flex gap-3 justify-end pt-2">
            <button type="button" onClick={() => setShowAdd(false)} className="px-4 py-2 rounded-lg border border-border text-sm text-muted-foreground hover:bg-muted transition-colors">Cancel</button>
            <button type="submit" className="px-4 py-2 gradient-accent text-accent-foreground rounded-lg text-sm font-semibold hover:opacity-90 transition-opacity">Add Item</button>
          </div>
        </form>
      </FormDialog>

      <FormDialog open={!!showView} onClose={() => setShowView(null)} title={showView?.id || ""}>
        {showView && (
          <div className="space-y-4">
            <div><label className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Item Name</label><p className="text-sm text-card-foreground mt-1">{showView.name}</p></div>
            <div className="grid grid-cols-2 gap-4">
              <div><label className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Category</label><p className="text-sm text-card-foreground mt-1">{showView.category}</p></div>
              <div><label className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Branch</label><p className="text-sm text-card-foreground mt-1">{showView.branch}</p></div>
              <div><label className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Stock</label><p className="text-sm font-mono-data text-card-foreground mt-1">{showView.stock} / min: {showView.minStock}</p></div>
              <div><label className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Expiry</label><p className="text-sm font-mono-data text-card-foreground mt-1">{showView.expiry}</p></div>
              <div><label className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Status</label><p className="mt-1"><span className={`text-[11px] font-semibold px-2.5 py-1 rounded-full ${statusColors[showView.status]}`}>{showView.status}</span></p></div>
            </div>
          </div>
        )}
      </FormDialog>
    </div>
  );
};

export default Inventory;
