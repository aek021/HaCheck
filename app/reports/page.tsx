"use client";

import { useState } from "react";
import { DashboardShell } from "@/components/dashboard/dashboard-shell";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { CircularProgress } from "@/components/ui/circular-progress";
import { toast } from "sonner";
import {
  FileText,
  Download,
  Printer,
  Share2,
  ShieldCheck,
  KeyRound,
  MailWarning,
  Smartphone,
  Globe,
  Check,
  AlertTriangle,
  TrendingUp,
  Calendar,
  ChevronRight,
} from "lucide-react";

const reportData = {
  score: 72,
  trend: "+8",
  generatedAt: new Date().toLocaleDateString(),
  sections: [
    {
      title: "Password Analysis",
      icon: KeyRound,
      status: "warning",
      items: [
        { label: "Weak Passwords", value: "3", status: "warning" },
        { label: "Reused Passwords", value: "2", status: "warning" },
        { label: "Strong Passwords", value: "5", status: "success" },
      ],
    },
    {
      title: "Email Breach Status",
      icon: MailWarning,
      status: "danger",
      items: [
        { label: "Breached Accounts", value: "1", status: "danger" },
        { label: "Safe Accounts", value: "4", status: "success" },
      ],
    },
    {
      title: "MFA Status",
      icon: ShieldCheck,
      status: "success",
      items: [
        { label: "MFA Enabled", value: "Yes", status: "success" },
        { label: "Accounts Protected", value: "6/8", status: "success" },
      ],
    },
    {
      title: "Device Security",
      icon: Smartphone,
      status: "success",
      items: [
        { label: "Windows PC", value: "83%", status: "success" },
        { label: "Android Phone", value: "67%", status: "warning" },
      ],
    },
    {
      title: "Browser Audit",
      icon: Globe,
      status: "warning",
      items: [
        { label: "Browser Updated", value: "Yes", status: "success" },
        { label: "Safe Browsing", value: "Enabled", status: "success" },
        { label: "Dangerous Extensions", value: "1", status: "warning" },
      ],
    },
  ],
  recommendations: [
    "Enable MFA on all remaining accounts",
    "Change passwords for 3 weak accounts",
    "Remove 1 dangerous browser extension",
    "Enable screen lock on Windows PC",
    "Review app permissions on Android",
  ],
};

export default function ReportsPage() {
  const [selectedReport, setSelectedReport] = useState("current");

  const handleDownload = () => {
    toast.success("Security Report PDF downloaded");
  };

  const handlePrint = () => {
    window.print();
  };

  const handleShare = () => {
    toast.success("Report link copied to clipboard");
  };

  return (
    <DashboardShell>
      <div className="space-y-6">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <h1 className="text-2xl font-bold">Security Reports</h1>
            <p className="text-muted-foreground">Download and share your security analysis</p>
          </div>
          <div className="flex gap-2">
            <Button onClick={handleDownload}>
              <Download className="mr-2 h-4 w-4" />
              Download PDF
            </Button>
            <Button variant="outline" onClick={handlePrint}>
              <Printer className="mr-2 h-4 w-4" />
              Print
            </Button>
            <Button variant="outline" onClick={handleShare}>
              <Share2 className="mr-2 h-4 w-4" />
              Share
            </Button>
          </div>
        </div>

        {/* Report summary */}
        <Card className="glass">
          <CardContent className="p-6">
            <div className="flex flex-col items-center gap-6 sm:flex-row">
              <CircularProgress value={reportData.score} size={160}>
                <span className="text-4xl font-bold">{reportData.score}</span>
                <span className="text-xs text-muted-foreground">Security Score</span>
              </CircularProgress>
              <div className="flex-1">
                <div className="mb-2 flex items-center gap-2">
                  <Badge variant="success">Protected</Badge>
                  <span className="flex items-center gap-1 text-sm text-success">
                    <TrendingUp className="h-4 w-4" />
                    {reportData.trend} this month
                  </span>
                </div>
                <p className="text-sm text-muted-foreground">
                  Report generated on {reportData.generatedAt}
                </p>
                <div className="mt-4 grid grid-cols-2 gap-4 sm:grid-cols-4">
                  <StatItem label="Weak Passwords" value="3" color="text-warning" />
                  <StatItem label="Breached Accounts" value="1" color="text-danger" />
                  <StatItem label="MFA Enabled" value="Yes" color="text-success" />
                  <StatItem label="Devices at Risk" value="1" color="text-warning" />
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Report sections */}
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
          {reportData.sections.map((section) => {
            const Icon = section.icon;
            return (
              <Card key={section.title} className="glass">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-base">
                    <Icon className="h-5 w-5 text-primary" />
                    {section.title}
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-2">
                  {section.items.map((item, idx) => (
                    <div key={idx} className="flex items-center justify-between rounded-lg border border-white/10 px-3 py-2">
                      <span className="text-sm text-muted-foreground">{item.label}</span>
                      <span className={`flex items-center gap-1.5 text-sm font-medium ${
                        item.status === "success" ? "text-success" :
                        item.status === "warning" ? "text-warning" : "text-danger"
                      }`}>
                        {item.status === "success" ? (
                          <Check className="h-3.5 w-3.5" />
                        ) : (
                          <AlertTriangle className="h-3.5 w-3.5" />
                        )}
                        {item.value}
                      </span>
                    </div>
                  ))}
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Recommendations */}
        <Card className="glass">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <ShieldCheck className="h-5 w-5 text-primary" />
              Recommended Actions
            </CardTitle>
            <CardDescription>Improve your security score by following these steps</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              {reportData.recommendations.map((rec, idx) => (
                <div key={idx} className="flex items-start gap-3 rounded-lg border border-white/10 bg-white/5 p-3">
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary/20 text-xs font-bold text-primary">
                    {idx + 1}
                  </span>
                  <span className="text-sm text-muted-foreground">{rec}</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Previous reports */}
        <Card className="glass">
          <CardHeader>
            <CardTitle>Previous Reports</CardTitle>
          </CardHeader>
          <CardContent className="space-y-2">
            {[
              { date: "July 2026", score: 64, trend: "+8" },
              { date: "June 2026", score: 58, trend: "+6" },
              { date: "May 2026", score: 52, trend: "+4" },
            ].map((report, idx) => (
              <div key={idx} className="flex items-center justify-between rounded-lg border border-white/10 p-3">
                <div className="flex items-center gap-3">
                  <Calendar className="h-4 w-4 text-muted-foreground" />
                  <span className="text-sm font-medium">{report.date}</span>
                </div>
                <div className="flex items-center gap-4">
                  <span className="text-sm font-bold">{report.score}</span>
                  <span className="flex items-center gap-1 text-xs text-success">
                    <TrendingUp className="h-3 w-3" />
                    {report.trend}
                  </span>
                  <Button variant="ghost" size="sm" onClick={handleDownload}>
                    <Download className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </DashboardShell>
  );
}

function StatItem({
  label,
  value,
  color,
}: {
  label: string;
  value: string;
  color: string;
}) {
  return (
    <div>
      <div className={`text-xl font-bold ${color}`}>{value}</div>
      <div className="text-xs text-muted-foreground">{label}</div>
    </div>
  );
}