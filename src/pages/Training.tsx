import { useState } from "react";
import { GraduationCap, Plus, Search, Filter, Users, BookOpen, Award, Eye } from "lucide-react";
import FormDialog from "@/components/FormDialog";
import { useToast } from "@/hooks/use-toast";

const initialCourses = [
  { id: "TRN-001", name: "Fire Safety Basics", type: "Mandatory", format: "Video", enrolled: 245, completed: 210, compliance: 86, status: "Active", description: "Covers fundamental fire safety protocols, use of fire extinguishers, and evacuation procedures." },
  { id: "TRN-002", name: "Emergency Evacuation Procedures", type: "Mandatory", format: "Onsite", enrolled: 180, completed: 175, compliance: 97, status: "Active", description: "Practical onsite drill covering all emergency exit routes and assembly points." },
  { id: "TRN-003", name: "PPE Usage & Maintenance", type: "Mandatory", format: "PDF + Quiz", enrolled: 320, completed: 248, compliance: 78, status: "Active", description: "Guidelines for correct usage, maintenance, and replacement of PPE equipment." },
  { id: "TRN-004", name: "First Aid & CPR", type: "Optional", format: "Video", enrolled: 95, completed: 72, compliance: 76, status: "Active", description: "Basic first aid techniques including CPR, wound care, and emergency response." },
  { id: "TRN-005", name: "Chemical Handling Safety", type: "Mandatory", format: "Onsite", enrolled: 60, completed: 60, compliance: 100, status: "Completed", description: "Safe handling, storage, and disposal of hazardous chemicals." },
  { id: "TRN-006", name: "Electrical Safety Awareness", type: "Optional", format: "Video", enrolled: 110, completed: 45, compliance: 41, status: "Active", description: "Identification of electrical hazards and safe working practices." },
];

const Training = () => {
  const [courses, setCourses] = useState(initialCourses);
  const [showAdd, setShowAdd] = useState(false);
  const [showView, setShowView] = useState<typeof initialCourses[0] | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [filterType, setFilterType] = useState<string | null>(null);
  const [showFilter, setShowFilter] = useState(false);
  const { toast } = useToast();
  const [form, setForm] = useState({ name: "", type: "Mandatory", format: "Video", description: "" });

  const filteredCourses = courses.filter(c => {
    const matchSearch = !searchQuery || c.name.toLowerCase().includes(searchQuery.toLowerCase());
    const matchFilter = !filterType || c.type === filterType;
    return matchSearch && matchFilter;
  });

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    const newCourse = { id: `TRN-${String(courses.length + 1).padStart(3, "0")}`, name: form.name, type: form.type, format: form.format, enrolled: 0, completed: 0, compliance: 0, status: "Active", description: form.description };
    setCourses([newCourse, ...courses]);
    setShowAdd(false);
    setForm({ name: "", type: "Mandatory", format: "Video", description: "" });
    toast({ title: "Course created", description: `${newCourse.id} has been created.` });
  };

  const inputClass = "h-9 w-full rounded-lg border border-input bg-background px-3 text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring";
  const selectClass = "h-9 w-full rounded-lg border border-input bg-background px-3 text-sm focus:outline-none focus:ring-2 focus:ring-ring";

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-foreground flex items-center gap-2"><GraduationCap className="h-6 w-6 text-accent" />Training & LMS</h1>
          <p className="text-sm text-muted-foreground mt-1">Manage safety training courses, certifications, and compliance tracking</p>
        </div>
        <button onClick={() => setShowAdd(true)} className="gradient-accent text-accent-foreground px-4 py-2.5 rounded-lg text-sm font-semibold flex items-center gap-2 hover:opacity-90 transition-opacity"><Plus className="h-4 w-4" /> New Course</button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="rounded-xl border border-border bg-card p-4 shadow-card flex items-center gap-3"><div className="h-10 w-10 rounded-lg bg-accent/10 flex items-center justify-center"><BookOpen className="h-5 w-5 text-accent" /></div><div><p className="text-xs text-muted-foreground">Active Courses</p><p className="text-lg font-bold font-mono-data text-card-foreground">{courses.filter(c => c.status === "Active").length}</p></div></div>
        <div className="rounded-xl border border-border bg-card p-4 shadow-card flex items-center gap-3"><div className="h-10 w-10 rounded-lg bg-info/10 flex items-center justify-center"><Users className="h-5 w-5 text-info" /></div><div><p className="text-xs text-muted-foreground">Total Enrolled</p><p className="text-lg font-bold font-mono-data text-card-foreground">{courses.reduce((s, c) => s + c.enrolled, 0).toLocaleString()}</p></div></div>
        <div className="rounded-xl border border-border bg-card p-4 shadow-card flex items-center gap-3"><div className="h-10 w-10 rounded-lg bg-success/10 flex items-center justify-center"><Award className="h-5 w-5 text-success" /></div><div><p className="text-xs text-muted-foreground">Avg. Compliance</p><p className="text-lg font-bold font-mono-data text-success">{courses.length ? Math.round(courses.reduce((s, c) => s + c.compliance, 0) / courses.length) : 0}%</p></div></div>
      </div>

      <div className="flex items-center gap-3">
        <div className="relative flex-1 max-w-sm"><Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" /><input value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} className="h-9 w-full rounded-lg border border-input bg-card pl-9 pr-4 text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring" placeholder="Search courses..." /></div>
        <div className="relative">
          <button onClick={() => setShowFilter(!showFilter)} className="h-9 px-3 rounded-lg border border-border bg-card text-sm text-muted-foreground flex items-center gap-2 hover:bg-muted transition-colors"><Filter className="h-3.5 w-3.5" /> Filter</button>
          {showFilter && (
            <div className="absolute top-10 right-0 w-36 rounded-lg border border-border bg-card shadow-lg z-50 py-1 animate-fade-in">
              {[null, "Mandatory", "Optional"].map(t => <button key={t || "all"} onClick={() => { setFilterType(t); setShowFilter(false); }} className={`w-full px-3 py-2 text-sm text-left hover:bg-muted ${filterType === t ? "text-accent font-semibold" : "text-card-foreground"}`}>{t || "All"}</button>)}
            </div>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredCourses.map((course) => (
          <div key={course.id} className="rounded-xl border border-border bg-card p-5 shadow-card hover:shadow-card-hover transition-shadow animate-fade-in cursor-pointer" onClick={() => setShowView(course)}>
            <div className="flex items-start justify-between mb-3">
              <span className="font-mono-data text-xs font-semibold text-accent">{course.id}</span>
              <span className={`text-[11px] font-semibold px-2 py-0.5 rounded-full ${course.type === "Mandatory" ? "bg-destructive/10 text-destructive" : "bg-muted text-muted-foreground"}`}>{course.type}</span>
            </div>
            <h3 className="text-sm font-bold text-card-foreground mb-1">{course.name}</h3>
            <p className="text-xs text-muted-foreground mb-4">{course.format}</p>
            <div className="space-y-2">
              <div className="flex justify-between text-xs"><span className="text-muted-foreground">Compliance</span><span className="font-mono-data font-semibold text-card-foreground">{course.compliance}%</span></div>
              <div className="h-2 w-full rounded-full bg-muted overflow-hidden"><div className="h-full rounded-full transition-all duration-500" style={{ width: `${course.compliance}%`, backgroundColor: course.compliance >= 80 ? "hsl(142, 72%, 29%)" : course.compliance >= 50 ? "hsl(38, 92%, 50%)" : "hsl(0, 72%, 51%)" }} /></div>
              <div className="flex justify-between text-xs text-muted-foreground"><span>{course.completed}/{course.enrolled} completed</span></div>
            </div>
          </div>
        ))}
      </div>

      <FormDialog open={showAdd} onClose={() => setShowAdd(false)} title="New Training Course">
        <form onSubmit={handleAdd} className="space-y-4">
          <div><label className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-1.5 block">Course Name</label><input value={form.name} onChange={(e) => setForm({...form, name: e.target.value})} required className={inputClass} placeholder="e.g. Fire Safety Basics" /></div>
          <div className="grid grid-cols-2 gap-3">
            <div><label className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-1.5 block">Type</label><select value={form.type} onChange={(e) => setForm({...form, type: e.target.value})} className={selectClass}><option>Mandatory</option><option>Optional</option></select></div>
            <div><label className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-1.5 block">Format</label><select value={form.format} onChange={(e) => setForm({...form, format: e.target.value})} className={selectClass}><option>Video</option><option>Onsite</option><option>PDF + Quiz</option><option>Interactive</option></select></div>
          </div>
          <div><label className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-1.5 block">Description</label><textarea value={form.description} onChange={(e) => setForm({...form, description: e.target.value})} rows={3} className="w-full rounded-lg border border-input bg-background px-3 py-2 text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring resize-none" placeholder="Course description..." /></div>
          <div className="flex gap-3 justify-end pt-2">
            <button type="button" onClick={() => setShowAdd(false)} className="px-4 py-2 rounded-lg border border-border text-sm text-muted-foreground hover:bg-muted transition-colors">Cancel</button>
            <button type="submit" className="px-4 py-2 gradient-accent text-accent-foreground rounded-lg text-sm font-semibold hover:opacity-90 transition-opacity">Create Course</button>
          </div>
        </form>
      </FormDialog>

      <FormDialog open={!!showView} onClose={() => setShowView(null)} title={showView?.name || ""}>
        {showView && (
          <div className="space-y-4">
            <div className="flex items-center gap-2"><span className="font-mono-data text-xs font-semibold text-accent">{showView.id}</span><span className={`text-[11px] font-semibold px-2 py-0.5 rounded-full ${showView.type === "Mandatory" ? "bg-destructive/10 text-destructive" : "bg-muted text-muted-foreground"}`}>{showView.type}</span><span className={`text-[11px] font-semibold px-2 py-0.5 rounded-full ${showView.status === "Active" ? "bg-success/10 text-success" : "bg-muted text-muted-foreground"}`}>{showView.status}</span></div>
            <div><label className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Description</label><p className="text-sm text-card-foreground mt-1">{showView.description}</p></div>
            <div><label className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Format</label><p className="text-sm text-card-foreground mt-1">{showView.format}</p></div>
            <div className="grid grid-cols-3 gap-4">
              <div><label className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Enrolled</label><p className="text-lg font-bold font-mono-data text-card-foreground mt-1">{showView.enrolled}</p></div>
              <div><label className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Completed</label><p className="text-lg font-bold font-mono-data text-success mt-1">{showView.completed}</p></div>
              <div><label className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Compliance</label><p className="text-lg font-bold font-mono-data mt-1" style={{ color: showView.compliance >= 80 ? "hsl(142, 72%, 29%)" : showView.compliance >= 50 ? "hsl(38, 92%, 50%)" : "hsl(0, 72%, 51%)" }}>{showView.compliance}%</p></div>
            </div>
            <div className="h-3 w-full rounded-full bg-muted overflow-hidden"><div className="h-full rounded-full transition-all duration-500" style={{ width: `${showView.compliance}%`, backgroundColor: showView.compliance >= 80 ? "hsl(142, 72%, 29%)" : showView.compliance >= 50 ? "hsl(38, 92%, 50%)" : "hsl(0, 72%, 51%)" }} /></div>
          </div>
        )}
      </FormDialog>
    </div>
  );
};

export default Training;
