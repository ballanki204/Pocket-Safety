import {
  AlertTriangle,
  Package,
  GraduationCap,
  ClipboardCheck,
  TrendingUp,
  TrendingDown,
  Clock,
  CheckCircle2,
} from "lucide-react";
import StatCard from "@/components/StatCard";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  LineChart,
  Line,
} from "recharts";

const hiraData = [
  { month: "Jan", open: 12, closed: 8 },
  { month: "Feb", open: 15, closed: 13 },
  { month: "Mar", open: 9, closed: 11 },
  { month: "Apr", open: 18, closed: 14 },
  { month: "May", open: 7, closed: 9 },
  { month: "Jun", open: 11, closed: 10 },
];

const riskData = [
  { name: "Low", value: 42, color: "hsl(142, 72%, 29%)" },
  { name: "Medium", value: 28, color: "hsl(38, 92%, 50%)" },
  { name: "High", value: 18, color: "hsl(0, 72%, 51%)" },
  { name: "Critical", value: 12, color: "hsl(0, 90%, 35%)" },
];

const complianceData = [
  { week: "W1", score: 72 },
  { week: "W2", score: 78 },
  { week: "W3", score: 75 },
  { week: "W4", score: 82 },
  { week: "W5", score: 88 },
  { week: "W6", score: 85 },
  { week: "W7", score: 91 },
  { week: "W8", score: 89 },
];

const recentActivity = [
  { id: "HIRA-0042", type: "HIRA", action: "New hazard reported", branch: "Mumbai HQ", time: "12 min ago", status: "Open" },
  { id: "INV-0189", type: "Inventory", action: "Fire extinguisher expiry alert", branch: "Delhi Branch", time: "28 min ago", status: "Warning" },
  { id: "TRN-0067", type: "Training", action: "Safety drill completed", branch: "Chennai Site", time: "1 hr ago", status: "Completed" },
  { id: "CHK-0134", type: "Checklist", action: "Monthly audit submitted", branch: "Hyderabad", time: "2 hrs ago", status: "Pending" },
  { id: "HIRA-0041", type: "HIRA", action: "Corrective action overdue", branch: "Pune Factory", time: "3 hrs ago", status: "Escalated" },
];

const statusColors: Record<string, string> = {
  Open: "bg-info/10 text-info",
  Warning: "bg-warning/10 text-warning",
  Completed: "bg-success/10 text-success",
  Pending: "bg-muted text-muted-foreground",
  Escalated: "bg-destructive/10 text-destructive",
};

const Dashboard = () => {
  return (
    <div className="space-y-6">
      {/* Page header */}
      <div>
        <h1 className="text-2xl font-bold text-foreground">Safety Dashboard</h1>
        <p className="text-sm text-muted-foreground mt-1">
          Overview of safety compliance across all branches
        </p>
      </div>

      {/* Stats row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          title="Open HIRA Tickets"
          value={24}
          change="+3 from last week"
          changeType="negative"
          icon={AlertTriangle}
        />
        <StatCard
          title="Inventory Items"
          value="1,284"
          change="12 expiring soon"
          changeType="negative"
          icon={Package}
        />
        <StatCard
          title="Training Compliance"
          value="87%"
          change="+5% this month"
          changeType="positive"
          icon={GraduationCap}
        />
        <StatCard
          title="Checklists Completed"
          value={156}
          change="98% on-time"
          changeType="positive"
          icon={ClipboardCheck}
        />
      </div>

      {/* Charts row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {/* HIRA Bar Chart */}
        <div className="lg:col-span-2 rounded-xl border border-border bg-card p-5 shadow-card animate-fade-in">
          <h3 className="text-sm font-semibold text-card-foreground mb-4">HIRA Tickets — Open vs Closed</h3>
          <ResponsiveContainer width="100%" height={260}>
            <BarChart data={hiraData}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(220, 13%, 89%)" />
              <XAxis dataKey="month" tick={{ fontSize: 12 }} stroke="hsl(220, 9%, 46%)" />
              <YAxis tick={{ fontSize: 12 }} stroke="hsl(220, 9%, 46%)" />
              <Tooltip
                contentStyle={{
                  backgroundColor: "hsl(0, 0%, 100%)",
                  border: "1px solid hsl(220, 13%, 89%)",
                  borderRadius: "8px",
                  fontSize: "12px",
                }}
              />
              <Bar dataKey="open" fill="hsl(0, 72%, 51%)" radius={[4, 4, 0, 0]} />
              <Bar dataKey="closed" fill="hsl(142, 72%, 29%)" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Risk Distribution */}
        <div className="rounded-xl border border-border bg-card p-5 shadow-card animate-fade-in">
          <h3 className="text-sm font-semibold text-card-foreground mb-4">Risk Distribution</h3>
          <ResponsiveContainer width="100%" height={200}>
            <PieChart>
              <Pie
                data={riskData}
                cx="50%"
                cy="50%"
                innerRadius={55}
                outerRadius={80}
                dataKey="value"
                stroke="none"
              >
                {riskData.map((entry, index) => (
                  <Cell key={index} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
          <div className="flex flex-wrap gap-3 mt-2 justify-center">
            {riskData.map((item) => (
              <div key={item.name} className="flex items-center gap-1.5 text-xs">
                <div className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: item.color }} />
                <span className="text-muted-foreground">{item.name}</span>
                <span className="font-mono-data font-semibold text-card-foreground">{item.value}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {/* Compliance Trend */}
        <div className="rounded-xl border border-border bg-card p-5 shadow-card animate-fade-in">
          <h3 className="text-sm font-semibold text-card-foreground mb-4">Compliance Score Trend</h3>
          <ResponsiveContainer width="100%" height={200}>
            <LineChart data={complianceData}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(220, 13%, 89%)" />
              <XAxis dataKey="week" tick={{ fontSize: 11 }} stroke="hsl(220, 9%, 46%)" />
              <YAxis domain={[60, 100]} tick={{ fontSize: 11 }} stroke="hsl(220, 9%, 46%)" />
              <Tooltip />
              <Line
                type="monotone"
                dataKey="score"
                stroke="hsl(36, 100%, 50%)"
                strokeWidth={2.5}
                dot={{ fill: "hsl(36, 100%, 50%)", r: 3 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Recent Activity */}
        <div className="lg:col-span-2 rounded-xl border border-border bg-card p-5 shadow-card animate-fade-in">
          <h3 className="text-sm font-semibold text-card-foreground mb-4">Recent Activity</h3>
          <div className="space-y-3">
            {recentActivity.map((item) => (
              <div
                key={item.id}
                className="flex items-center justify-between rounded-lg border border-border bg-background p-3 hover:bg-muted/50 transition-colors"
              >
                <div className="flex items-center gap-3">
                  <span className="font-mono-data text-xs font-semibold text-accent">{item.id}</span>
                  <div>
                    <p className="text-sm font-medium text-card-foreground">{item.action}</p>
                    <p className="text-xs text-muted-foreground">{item.branch}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <span className={`text-[11px] font-semibold px-2.5 py-1 rounded-full ${statusColors[item.status]}`}>
                    {item.status}
                  </span>
                  <span className="text-xs text-muted-foreground flex items-center gap-1">
                    <Clock className="h-3 w-3" />
                    {item.time}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
