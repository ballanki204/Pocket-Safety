import { useState } from "react";
import { Building2, ChevronRight, ChevronDown, Plus, MapPin, Users } from "lucide-react";
import FormDialog from "@/components/FormDialog";
import { useToast } from "@/hooks/use-toast";

const initialOrgTree = [
  {
    name: "Pocket Safety Group",
    type: "Group",
    companies: [
      {
        name: "Pocket Safety India Pvt. Ltd.",
        type: "Company",
        expanded: true,
        branches: [
          { name: "Mumbai HQ", departments: 5, employees: 120, location: "Maharashtra" },
          { name: "Delhi Branch", departments: 3, employees: 85, location: "New Delhi" },
          { name: "Chennai Site", departments: 4, employees: 95, location: "Tamil Nadu" },
        ],
      },
      {
        name: "Pocket Safety South Zone",
        type: "Sub-Company",
        expanded: true,
        branches: [
          { name: "Hyderabad Office", departments: 3, employees: 60, location: "Telangana" },
          { name: "Pune Factory", departments: 6, employees: 150, location: "Maharashtra" },
        ],
      },
    ],
  },
];

const Organization = () => {
  const [orgTree, setOrgTree] = useState(initialOrgTree);
  const [expandedCompanies, setExpandedCompanies] = useState<Record<string, boolean>>({ "Pocket Safety India Pvt. Ltd.": true, "Pocket Safety South Zone": true });
  const [showAdd, setShowAdd] = useState(false);
  const [addType, setAddType] = useState<"company" | "branch">("company");
  const [selectedCompany, setSelectedCompany] = useState("");
  const { toast } = useToast();
  const [form, setForm] = useState({ name: "", type: "Company", location: "", departments: "1", employees: "0" });

  const toggleCompany = (name: string) => setExpandedCompanies(prev => ({ ...prev, [name]: !prev[name] }));

  const handleAddEntity = (type: "company" | "branch", companyName?: string) => {
    setAddType(type);
    setSelectedCompany(companyName || "");
    setShowAdd(true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newTree = [...orgTree];
    if (addType === "company") {
      newTree[0].companies.push({ name: form.name, type: form.type, expanded: true, branches: [] });
    } else {
      const company = newTree[0].companies.find(c => c.name === selectedCompany);
      if (company) company.branches.push({ name: form.name, departments: parseInt(form.departments), employees: parseInt(form.employees), location: form.location });
    }
    setOrgTree(newTree);
    setShowAdd(false);
    setForm({ name: "", type: "Company", location: "", departments: "1", employees: "0" });
    toast({ title: `${addType === "company" ? "Company" : "Branch"} added`, description: `${form.name} has been added.` });
  };

  const inputClass = "h-9 w-full rounded-lg border border-input bg-background px-3 text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring";
  const selectClass = "h-9 w-full rounded-lg border border-input bg-background px-3 text-sm focus:outline-none focus:ring-2 focus:ring-ring";

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-foreground flex items-center gap-2"><Building2 className="h-6 w-6 text-accent" />Organization Hierarchy</h1>
          <p className="text-sm text-muted-foreground mt-1">Manage company structure, branches, and departments</p>
        </div>
        <button onClick={() => handleAddEntity("company")} className="gradient-accent text-accent-foreground px-4 py-2.5 rounded-lg text-sm font-semibold flex items-center gap-2 hover:opacity-90 transition-opacity"><Plus className="h-4 w-4" /> Add Entity</button>
      </div>

      {orgTree.map((group) => (
        <div key={group.name} className="space-y-3 animate-fade-in">
          <div className="rounded-xl border border-border bg-primary p-4 shadow-card">
            <h2 className="text-lg font-bold text-primary-foreground">{group.name}</h2>
            <p className="text-xs text-primary-foreground/70 uppercase tracking-wider">{group.type}</p>
          </div>

          <div className="ml-6 space-y-3">
            {group.companies.map((company) => (
              <div key={company.name} className="space-y-3">
                <div className="rounded-xl border border-border bg-card p-4 shadow-card flex items-center gap-3 cursor-pointer hover:bg-muted/30 transition-colors" onClick={() => toggleCompany(company.name)}>
                  <div className="h-8 w-8 rounded-lg bg-accent/10 flex items-center justify-center"><Building2 className="h-4 w-4 text-accent" /></div>
                  <div className="flex-1"><h3 className="text-sm font-bold text-card-foreground">{company.name}</h3><p className="text-xs text-muted-foreground">{company.type} · {company.branches.length} branches</p></div>
                  <button onClick={(e) => { e.stopPropagation(); handleAddEntity("branch", company.name); }} className="h-7 px-2 rounded-md border border-border text-xs text-muted-foreground hover:bg-muted flex items-center gap-1 transition-colors"><Plus className="h-3 w-3" /> Branch</button>
                  {expandedCompanies[company.name] ? <ChevronDown className="h-4 w-4 text-muted-foreground" /> : <ChevronRight className="h-4 w-4 text-muted-foreground" />}
                </div>

                {expandedCompanies[company.name] && (
                  <div className="ml-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3 animate-fade-in">
                    {company.branches.map((branch) => (
                      <div key={branch.name} className="rounded-lg border border-border bg-card p-4 shadow-card hover:shadow-card-hover transition-shadow">
                        <h4 className="text-sm font-semibold text-card-foreground">{branch.name}</h4>
                        <div className="mt-2 space-y-1.5">
                          <div className="flex items-center gap-1.5 text-xs text-muted-foreground"><MapPin className="h-3 w-3" /> {branch.location}</div>
                          <div className="flex items-center gap-1.5 text-xs text-muted-foreground"><Users className="h-3 w-3" /> {branch.employees} employees · {branch.departments} departments</div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      ))}

      <FormDialog open={showAdd} onClose={() => setShowAdd(false)} title={addType === "company" ? "Add Company" : "Add Branch"}>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div><label className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-1.5 block">Name</label><input value={form.name} onChange={(e) => setForm({...form, name: e.target.value})} required className={inputClass} placeholder={addType === "company" ? "Company name" : "Branch name"} /></div>
          {addType === "company" ? (
            <div><label className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-1.5 block">Type</label><select value={form.type} onChange={(e) => setForm({...form, type: e.target.value})} className={selectClass}><option>Company</option><option>Sub-Company</option></select></div>
          ) : (
            <>
              <div><label className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-1.5 block">Location</label><input value={form.location} onChange={(e) => setForm({...form, location: e.target.value})} required className={inputClass} placeholder="e.g. Maharashtra" /></div>
              <div className="grid grid-cols-2 gap-3">
                <div><label className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-1.5 block">Departments</label><input type="number" value={form.departments} onChange={(e) => setForm({...form, departments: e.target.value})} min="1" className={inputClass} /></div>
                <div><label className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-1.5 block">Employees</label><input type="number" value={form.employees} onChange={(e) => setForm({...form, employees: e.target.value})} min="0" className={inputClass} /></div>
              </div>
            </>
          )}
          <div className="flex gap-3 justify-end pt-2">
            <button type="button" onClick={() => setShowAdd(false)} className="px-4 py-2 rounded-lg border border-border text-sm text-muted-foreground hover:bg-muted transition-colors">Cancel</button>
            <button type="submit" className="px-4 py-2 gradient-accent text-accent-foreground rounded-lg text-sm font-semibold hover:opacity-90 transition-opacity">Add {addType === "company" ? "Company" : "Branch"}</button>
          </div>
        </form>
      </FormDialog>
    </div>
  );
};

export default Organization;
