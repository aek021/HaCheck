"use client";

import { useState } from "react";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { DashboardShell } from "@/components/dashboard/dashboard-shell";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { toast } from "sonner";
import {
  Users,
  FileText,
  AlertTriangle,
  Activity,
  TrendingUp,
  TrendingDown,
  ShieldCheck,
  Eye,
  CheckCircle2,
  XCircle,
  Clock,
  BarChart3,
  MessageSquare,
  GraduationCap,
  Monitor,
  Download,
  RefreshCcw,
} from "lucide-react";

const adminStats = {
  totalUsers: 1248,
  activeUsers: 892,
  totalScans: 45231,
  threatsDetected: 1284,
  expertRequests: 47,
  pendingRequests: 12,
  reportsGenerated: 356,
  avgSecurityScore: 68,
};

const recentRequests = [
  { id: 1, name: "Ram Sharma", type: "Phishing", status: "PENDING", date: "2 hours ago", risk: "HIGH" },
  { id: 2, name: "Sita Gurung", type: "Financial Fraud", status: "PENDING", date: "5 hours ago", risk: "CRITICAL" },
  { id: 3, name: "Hari KC", type: "Account Breach", status: "REVIEWING", date: "1 day ago", risk: "MEDIUM" },
  { id: 4, name: "Gita Thapa", type: "OTP Fraud", status: "RESOLVED", date: "2 days ago", risk: "HIGH" },
  { id: 5, name: "Krishna Rai", type: "Social Media Hack", status: "PENDING", date: "3 days ago", risk: "MEDIUM" },
];

const recentActivity = [
  { id: 1, user: "Ram Sharma", action: "Scanned suspicious URL", time: "2 min ago", type: "url" },
  { id: 2, user: "Sita Gurung", action: "Checked email breach", time: "15 min ago", type: "email" },
  { id: 3, user: "Hari KC", action: "Generated strong password", time: "1 hour ago", type: "password" },
  { id: 4, user: "Gita Thapa", action: "Enabled MFA", time: "3 hours ago", type: "mfa" },
  { id: 5, user: "Krishna Rai", action: "Downloaded security report", time: "5 hours ago", type: "report" },
];

export default function AdminPage() {
  const { data: session, status } = useSession();
  const router = useRouter();
  const [activeTab, setActiveTab] = useState("overview");

  useEffect(() => {
    if (status === "unauthenticated") {
      router.push("/auth/signin");
    }
    // Check if user is admin
    if (session?.user?.role && session.user.role !== "ADMIN") {
      router.push("/dashboard");
    }
  }, [status, session, router]);

  if (status === "loading") {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <div className="text-center">
          <div className="mx-auto mb-4 h-12 w-12 animate-spin rounded-full border-2 border-primary border-t-transparent" />
          <p className="text-sm text-muted-foreground">Loading admin panel...</p>
        </div>
      </div>
    );
  }

  if (status === "unauthenticated" || session?.user?.role !== "ADMIN") return null;

  const tabs = [
    { id: "overview", label: "Overview", icon: BarChart3 },
    { id: "requests", label: "Expert Requests", icon: MessageSquare },
    { id: "reports", label: "Reports", icon: FileText },
    { id: "users", label: "Users", icon: Users },
    { id: "content", label: "Content", icon: GraduationCap },
  ];

  return (
    <DashboardShell>
      <div className="space-y-6">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <h1 className="text-2xl font-bold">Admin Dashboard</h1>
            <p className="text-muted-foreground">Monitor platform activity and manage reports</p>
          </div>
          <Button variant="outline">
            <RefreshCcw className="mr-2 h-4 w-4" />
            Refresh Data
          </Button>
        </div>

        {/* Admin tabs */}
        <div className="flex flex-wrap gap-2">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-2 rounded-lg px-4 py-2 text-sm transition-all ${
                  activeTab === tab.id
                    ? "bg-primary/10 text-primary"
                    : "text-muted-foreground hover:bg-white/5"
                }`}
              >
                <Icon className="h-4 w-4" />
                {tab.label}
              </button>
            );
          })}
        </div>

        {activeTab === "overview" && (
          <>
            {/* Stats grid */}
            <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
              <AdminStat
                icon={<Users className="h-5 w-5" />}
                label="Total Users"
                value={adminStats.totalUsers.toLocaleString()}
                trend="+12%"
                trendUp={true}
              />
              <AdminStat
                icon={<Activity className="h-5 w-5" />}
                label="Total Scans"
                value={adminStats.totalScans.toLocaleString()}
                trend="+8%"
                trendUp={true}
              />
              <AdminStat
                icon={<AlertTriangle className="h-5 w-5" />}
                label="Threats Detected"
                value={adminStats.threatsDetected.toLocaleString()}
                trend="-3%"
                trendUp={false}
              />
              <AdminStat
                icon={<ShieldCheck className="h-5 w-5" />}
                label="Avg Security Score"
                value={`${adminStats.avgSecurityScore}`}
                trend="+5%"
                trendUp={true}
              />
            </div>

            {/* Charts placeholder */}
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
              <Card className="glass">
                <CardHeader>
                  <CardTitle>Platform Usage</CardTitle>
                  <CardDescription>Weekly scan activity</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="flex h-48 items-end justify-between gap-2">
                    {[45, 62, 38, 75, 58, 82, 65].map((height, i) => (
                      <div key={i} className="flex flex-1 flex-col items-center gap-2">
                        <div
                          className="w-full rounded-t-lg bg-gradient-to-t from-primary/40 to-primary"
                          style={{ height: `${height}%` }}
                        />
                        <span className="text-xs text-muted-foreground">
                          {["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"][i]}
                        </span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              <Card className="glass">
                <CardHeader>
                  <CardTitle>Threat Categories</CardTitle>
                  <CardDescription>Distribution of detected threats</CardDescription>
                </CardHeader>
                <CardContent className="space-y-3">
                  <ThreatBar label="Phishing" value={35} color="bg-danger" />
                  <ThreatBar label="OTP Fraud" value={25} color="bg-warning" />
                  <ThreatBar label="Malware" value={20} color="bg-primary" />
                  <ThreatBar label="Social Engineering" value={12} color="bg-success" />
                  <ThreatBar label="Other" value={8} color="bg-secondary" />
                </CardContent>
              </Card>
            </div>

            {/* Recent activity */}
            <Card className="glass">
              <CardHeader>
                <CardTitle>Recent Platform Activity</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {recentActivity.map((activity) => (
                  <div key={activity.id} className="flex items-center justify-between rounded-lg border border-white/10 p-3">
                    <div className="flex items-center gap-3">
                      <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary/20">
                        <Activity className="h-4 w-4 text-primary" />
                      </div>
                      <div>
                        <p className="text-sm font-medium">{activity.user}</p>
                        <p className="text-xs text-muted-foreground">{activity.action}</p>
                      </div>
                    </div>
                    <span className="text-xs text-muted-foreground">{activity.time}</span>
                  </div>
                ))}
              </CardContent>
            </Card>
          </>
        )}

        {activeTab === "requests" && (
          <Card className="glass">
            <CardHeader>
              <CardTitle>Expert Requests</CardTitle>
              <CardDescription>Manage submitted expert requests</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-white/10 text-left text-muted-foreground">
                      <th className="pb-3 pr-4">User</th>
                      <th className="pb-3 pr-4">Incident Type</th>
                      <th className="pb-3 pr-4">Risk</th>
                      <th className="pb-3 pr-4">Status</th>
                      <th className="pb-3 pr-4">Date</th>
                      <th className="pb-3">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {recentRequests.map((request) => (
                      <tr key={request.id} className="border-b border-white/5">
                        <td className="py-3 pr-4 font-medium">{request.name}</td>
                        <td className="py-3 pr-4">{request.type}</td>
                        <td className="py-3 pr-4">
                          <Badge variant={request.risk === "CRITICAL" ? "danger" : request.risk === "HIGH" ? "warning" : "secondary"}>
                            {request.risk}
                          </Badge>
                        </td>
                        <td className="py-3 pr-4">
                          <Badge variant={request.status === "RESOLVED" ? "success" : request.status === "REVIEWING" ? "warning" : "secondary"}>
                            {request.status}
                          </Badge>
                        </td>
                        <td className="py-3 pr-4 text-muted-foreground">{request.date}</td>
                        <td className="py-3">
                          <div className="flex gap-2">
                            <Button variant="ghost" size="sm">
                              <Eye className="h-4 w-4" />
                            </Button>
                            <Button variant="ghost" size="sm" className="text-success">
                              <CheckCircle2 className="h-4 w-4" />
                            </Button>
                            <Button variant="ghost" size="sm" className="text-danger">
                              <XCircle className="h-4 w-4" />
                            </Button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>
        )}

        {activeTab === "reports" && (
          <Card className="glass">
            <CardHeader>
              <CardTitle>Generated Reports</CardTitle>
              <CardDescription>All security reports generated on the platform</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {[1, 2, 3, 4, 5].map((i) => (
                  <div key={i} className="flex items-center justify-between rounded-lg border border-white/10 p-3">
                    <div className="flex items-center gap-3">
                      <FileText className="h-5 w-5 text-primary" />
                      <div>
                        <p className="text-sm font-medium">Security Report #{i}</p>
                        <p className="text-xs text-muted-foreground">Generated {i} day{i > 1 ? "s" : ""} ago</p>
                      </div>
                    </div>
                    <Button variant="ghost" size="sm">
                      <Download className="h-4 w-4" />
                    </Button>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        )}

        {activeTab === "users" && (
          <Card className="glass">
            <CardHeader>
              <CardTitle>User Management</CardTitle>
              <CardDescription>Monitor platform users</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
                <AdminStat icon={<Users className="h-5 w-5" />} label="Total Users" value={adminStats.totalUsers.toLocaleString()} />
                <AdminStat icon={<Users className="h-5 w-5" />} label="Active Users" value={adminStats.activeUsers.toLocaleString()} />
                <AdminStat icon={<ShieldCheck className="h-5 w-5" />} label="MFA Enabled" value="68%" />
                <AdminStat icon={<AlertTriangle className="h-5 w-5" />} label="At Risk" value="12%" />
              </div>
            </CardContent>
          </Card>
        )}

        {activeTab === "content" && (
          <Card className="glass">
            <CardHeader>
              <CardTitle>Educational Content</CardTitle>
              <CardDescription>Manage learning center content</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {["Phishing Awareness", "OTP Fraud Prevention", "QR Code Scams", "SIM Swapping", "Public Wi-Fi Safety"].map((course, i) => (
                  <div key={i} className="flex items-center justify-between rounded-lg border border-white/10 p-3">
                    <div className="flex items-center gap-3">
                      <GraduationCap className="h-5 w-5 text-primary" />
                      <div>
                        <p className="text-sm font-medium">{course}</p>
                        <p className="text-xs text-muted-foreground">Published</p>
                      </div>
                    </div>
                    <Badge variant="success">Active</Badge>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </DashboardShell>
  );
}

function AdminStat({
  icon,
  label,
  value,
  trend,
  trendUp,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
  trend?: string;
  trendUp?: boolean;
}) {
  return (
    <Card className="glass">
      <CardContent className="p-4">
        <div className="mb-2 flex items-center justify-between">
          <div className="rounded-lg bg-white/5 p-2 text-primary">{icon}</div>
          {trend && (
            <span className={`flex items-center gap-1 text-xs ${trendUp ? "text-success" : "text-danger"}`}>
              {trendUp ? <TrendingUp className="h-3 w-3" /> : <TrendingDown className="h-3 w-3" />}
              {trend}
            </span>
          )}
        </div>
        <div className="text-2xl font-bold">{value}</div>
        <p className="text-xs text-muted-foreground">{label}</p>
      </CardContent>
    </Card>
  );
}

function ThreatBar({
  label,
  value,
  color,
}: {
  label: string;
  value: number;
  color: string;
}) {
  return (
    <div>
      <div className="mb-1 flex items-center justify-between text-sm">
        <span className="text-muted-foreground">{label}</span>
        <span className="font-medium">{value}%</span>
      </div>
      <div className="h-2 w-full overflow-hidden rounded-full bg-secondary">
        <div className={`h-full ${color}`} style={{ width: `${value}%` }} />
      </div>
    </div>
  );
}