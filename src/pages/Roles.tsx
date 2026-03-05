import { useState } from "react";
import { Shield, Plus, Check, X } from "lucide-react";
import FormDialog from "@/components/FormDialog";
import { useToast } from "@/hooks/use-toast";

const initialRoles = [
  { name: "Super Admin", description: "Full platform access including configuration", users: 2, permissions: { dashboard: true, hira: true, inventory: true, training: true, checklists: true, reports: true, organization: true, roles: true, settings: true } },
  { name: "Company Admin", description: "Manage users and masters within assigned company", users: 5, permissions: { dashboard: true, hira: true, inventory: true, training: true, checklists: true, reports: true, organization: true, roles: false, settings: false } },
  { name: "Safety Officer", description: "Field-level safety operations and ticket management", users: 18, permissions: { dashboard: true, hira: true, inventory: true, training: true, checklists: true, reports: true, organization: false, roles: false, settings: false } },
  { name: "Branch Manager", description: "Branch-level oversight and approvals", users: 8, permissions: { dashboard: true, hira: true, inventory: true, training: false, checklists: true, reports: true, organization: false, roles: false, settings: false } },
  { name: "Employee", description: "Basic access for training and hazard reporting", users: 450, permissions: { dashboard: true, hira: true, inventory: false, training: true, checklists: false, reports: false, organization: false, roles: false, settings: false } },
];

const modules = ["dashboard", "hira", "inventory", "training", "checklists", "reports", "organization", "roles", "settings"];

const Roles = () => {
  const [roles, setRoles] = useState(initialRoles);
  const [showAdd, setShowAdd] = useState(false);
  const { toast } = useToast();
  const [form, setForm] = useState({ name: "", description: "", permissions: Object.fromEntries(modules.map(m => [m, false])) as Record<string, boolean> });

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    setRoles([...roles, { name: form.name, description: form.description, users: 0, permissions: form.permissions as any }]);
    setShowAdd(false);
    setForm({ name: "", description: "", permissions: Object.fromEntries(modules.map(m => [m, false])) });
    toast({ title: "Role created", description: `${form.name} has been added.` });
  };

  const inputClass = "h-9 w-full rounded-lg border border-input bg-background px-3 text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring";

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-foreground flex items-center gap-2"><Shield className="h-6 w-6 text-accent" />Roles & Access Control</h1>
          <p className="text-sm text-muted-foreground mt-1">Configure role-based permissions across modules</p>
        </div>
        <button onClick={() => setShowAdd(true)} className="gradient-accent text-accent-foreground px-4 py-2.5 rounded-lg text-sm font-semibold flex items-center gap-2 hover:opacity-90 transition-opacity"><Plus className="h-4 w-4" /> New Role</button>
      </div>

      <div className="rounded-xl border border-border bg-card shadow-card overflow-x-auto animate-fade-in">
        <table className="w-full text-sm">
          <thead><tr className="border-b border-border bg-muted/50">
            <th className="text-left px-4 py-3 font-semibold text-muted-foreground text-xs uppercase tracking-wider sticky left-0 bg-muted/50 min-w-[180px]">Role</th>
            <th className="text-center px-3 py-3 font-semibold text-muted-foreground text-xs uppercase tracking-wider">Users</th>
            {modules.map(m => <th key={m} className="text-center px-3 py-3 font-semibold text-muted-foreground text-xs uppercase tracking-wider capitalize">{m}</th>)}
          </tr></thead>
          <tbody>
            {roles.map(role => (
              <tr key={role.name} className="border-b border-border last:border-0 hover:bg-muted/30 transition-colors">
                <td className="px-4 py-3 sticky left-0 bg-card"><p className="font-semibold text-card-foreground">{role.name}</p><p className="text-xs text-muted-foreground">{role.description}</p></td>
                <td className="text-center px-3 py-3 font-mono-data text-card-foreground">{role.users}</td>
                {modules.map(m => (
                  <td key={m} className="text-center px-3 py-3">
                    {role.permissions[m as keyof typeof role.permissions] ? (
                      <div className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-success/10"><Check className="h-3.5 w-3.5 text-success" /></div>
                    ) : (
                      <div className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-muted"><X className="h-3.5 w-3.5 text-muted-foreground" /></div>
                    )}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <FormDialog open={showAdd} onClose={() => setShowAdd(false)} title="New Role">
        <form onSubmit={handleAdd} className="space-y-4">
          <div><label className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-1.5 block">Role Name</label><input value={form.name} onChange={(e) => setForm({...form, name: e.target.value})} required className={inputClass} placeholder="e.g. Auditor" /></div>
          <div><label className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-1.5 block">Description</label><input value={form.description} onChange={(e) => setForm({...form, description: e.target.value})} required className={inputClass} placeholder="Role description" /></div>
          <div>
            <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-2 block">Module Permissions</label>
            <div className="grid grid-cols-3 gap-2">
              {modules.map(m => (
                <label key={m} className="flex items-center gap-2 rounded-lg border border-border p-2.5 cursor-pointer hover:bg-muted/50 transition-colors">
                  <input type="checkbox" checked={form.permissions[m]} onChange={(e) => setForm({...form, permissions: {...form.permissions, [m]: e.target.checked}})} className="rounded border-input" />
                  <span className="text-sm text-card-foreground capitalize">{m}</span>
                </label>
              ))}
            </div>
          </div>
          <div className="flex gap-3 justify-end pt-2">
            <button type="button" onClick={() => setShowAdd(false)} className="px-4 py-2 rounded-lg border border-border text-sm text-muted-foreground hover:bg-muted transition-colors">Cancel</button>
            <button type="submit" className="px-4 py-2 gradient-accent text-accent-foreground rounded-lg text-sm font-semibold hover:opacity-90 transition-opacity">Create Role</button>
          </div>
        </form>
      </FormDialog>
    </div>
  );
};

export default Roles;
