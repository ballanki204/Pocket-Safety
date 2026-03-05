import { BarChart3, Download, Calendar, Filter } from "lucide-react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  RadarChart,
  Radar,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
} from "recharts";

const branchPerformance = [
  { branch: "Mumbai", hira: 85, inventory: 92, training: 88, checklists: 90 },
  { branch: "Delhi", hira: 72, inventory: 78, training: 65, checklists: 80 },
  { branch: "Chennai", hira: 90, inventory: 85, training: 92, checklists: 95 },
  { branch: "Pune", hira: 65, inventory: 70, training: 78, checklists: 72 },
  { branch: "Hyderabad", hira: 88, inventory: 90, training: 85, checklists: 88 },
];

const radarData = [
  { metric: "HIRA", value: 82 },
  { metric: "Inventory", value: 88 },
  { metric: "Training", value: 85 },
  { metric: "Checklists", value: 90 },
  { metric: "Audits", value: 78 },
  { metric: "Compliance", value: 87 },
];

const Reports = () => {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-foreground flex items-center gap-2">
            <BarChart3 className="h-6 w-6 text-accent" />
            Reports & Analytics
          </h1>
          <p className="text-sm text-muted-foreground mt-1">Real-time safety performance insights and compliance reports</p>
        </div>
        <div className="flex items-center gap-2">
          <button className="h-9 px-3 rounded-lg border border-border bg-card text-sm text-muted-foreground flex items-center gap-2 hover:bg-muted transition-colors">
            <Calendar className="h-3.5 w-3.5" /> Last 30 Days
          </button>
          <button className="gradient-accent text-accent-foreground px-4 py-2 rounded-lg text-sm font-semibold flex items-center gap-2 hover:opacity-90 transition-opacity">
            <Download className="h-4 w-4" /> Export
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* Branch Performance */}
        <div className="rounded-xl border border-border bg-card p-5 shadow-card animate-fade-in">
          <h3 className="text-sm font-semibold text-card-foreground mb-4">Branch Performance Comparison</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={branchPerformance} layout="vertical">
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(220, 13%, 89%)" />
              <XAxis type="number" domain={[0, 100]} tick={{ fontSize: 11 }} stroke="hsl(220, 9%, 46%)" />
              <YAxis dataKey="branch" type="category" tick={{ fontSize: 11 }} stroke="hsl(220, 9%, 46%)" width={80} />
              <Tooltip />
              <Bar dataKey="hira" fill="hsl(0, 72%, 51%)" name="HIRA" radius={[0, 4, 4, 0]} />
              <Bar dataKey="training" fill="hsl(36, 100%, 50%)" name="Training" radius={[0, 4, 4, 0]} />
              <Bar dataKey="checklists" fill="hsl(142, 72%, 29%)" name="Checklists" radius={[0, 4, 4, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Overall Safety Radar */}
        <div className="rounded-xl border border-border bg-card p-5 shadow-card animate-fade-in">
          <h3 className="text-sm font-semibold text-card-foreground mb-4">Overall Safety Score</h3>
          <ResponsiveContainer width="100%" height={300}>
            <RadarChart data={radarData}>
              <PolarGrid stroke="hsl(220, 13%, 89%)" />
              <PolarAngleAxis dataKey="metric" tick={{ fontSize: 11 }} stroke="hsl(220, 9%, 46%)" />
              <PolarRadiusAxis domain={[0, 100]} tick={{ fontSize: 10 }} stroke="hsl(220, 9%, 46%)" />
              <Radar
                dataKey="value"
                stroke="hsl(36, 100%, 50%)"
                fill="hsl(36, 100%, 50%)"
                fillOpacity={0.2}
                strokeWidth={2}
              />
            </RadarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};

export default Reports;
