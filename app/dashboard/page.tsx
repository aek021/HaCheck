"use client";

import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { DashboardShell } from "@/components/dashboard/dashboard-shell";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { CircularProgress } from "@/components/ui/circular-progress";
import { Button } from "@/components/ui/button";
import {
  KeyRound,
  RefreshCcw,
  MailWarning,
  Link2,
  Bot,
  Siren,
  TrendingUp,
  TrendingDown,
  Eye,
  AlertTriangle,
  CheckCircle2,
  ShieldCheck,
  Smartphone,
  FileText,
  ArrowRight,
  Shield,
} from "lucide-react";
import { formatRelativeTime } from "@/lib/utils";
import Link from "next/link";

// Demo data
const demoScore = 72;
const demoSummary = {
  weakPasswords: 3,
  reusedPasswords: 2,
  breachedAccounts: 1,
  suspiciousUrls: 1,
  mfaEnabled: true,
  devicesAtRisk: 1,
};

const demoActivity = [
  {
    id: 1,
    type: "PASSWORD_ANALYZED",
    description: "Analyzed password strength",
    createdAt: new Date(Date.now() - 5 * 60 * 1000),
  },
  {
    id: 2,
    type: "URL_SCANNED",
    description: "Phishing URL detected",
    createdAt: new Date(Date.now() - 2 * 60 * 60 * 1000),
  },
  {
    id: 3,
    type: "EMAIL_CHECKED",
    description: "Email breach check completed",
    createdAt: new Date(Date.now() - 5 * 60 * 60 * 1000),
  },
  {
    id: 4,
    type: "MFA_ENABLED",
    description: "Enabled MFA on Gmail",
    createdAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000),
  },
  {
    id: 5,
    type: "REPORT_DOWNLOADED",
    description: "Downloaded security report",
    createdAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000),
  },
];

export default function DashboardPage() {
  const { data: session, status } = useSession();
  const router = useRouter();

  useEffect(() => {
    if (status === "unauthenticated") {
      router.push("/auth/signin");
    }
  }, [status, router]);

  if (status === "loading") {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <div className="text-center">
          <div className="mx-auto mb-4 h-12 w-12 animate-spin rounded-full border-2 border-primary border-t-transparent" />
          <p className="text-sm text-muted-foreground">Loading dashboard...</p>
        </div>
      </div>
    );
  }

  if (status === "unauthenticated") return null;

  return (
    <DashboardShell>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <h1 className="text-2xl font-bold">Welcome back, {session?.user?.name}</h1>
            <p className="text-muted-foreground">Here's your security overview</p>
          </div>
          <Button variant="outline">
            <RefreshCcw className="mr-2 h-4 w-4" />
            Refresh Analysis
          </Button>
        </div>

        {/* Security Score Card */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          <Card className="glass lg:col-span-1">
            <CardContent className="flex flex-col items-center justify-center p-8">
              <CircularProgress value={demoScore} size={200}>
                <span className="text-5xl font-bold">{demoScore}</span>
                <span className="text-sm text-muted-foreground">Security Score</span>
                <Badge variant={demoScore >= 70 ? "success" : "warning"} className="mt-2">
                  {demoScore >= 80 ? "Protected" : demoScore >= 60 ? "Getting Better" : "At Risk"}
                </Badge>
                <div className="mt-2 flex items-center gap-1 text-sm text-success">
                  <TrendingUp className="h-4 w-4" />
                  +8 this week
                </div>
              </CircularProgress>
            </CardContent>
          </Card>

          {/* Summary Cards */}
          <div className="grid grid-cols-2 gap-4 lg:col-span-2">
            <SummaryCard
              icon={<KeyRound className="h-5 w-5" />}
              label="Weak Passwords"
              value={demoSummary.weakPasswords}
              color="text-danger"
              bg="bg-danger/10"
            />
            <SummaryCard
              icon={<RefreshCcw className="h-5 w-5" />}
              label="Reused Passwords"
              value={demoSummary.reusedPasswords}
              color="text-warning"
              bg="bg-warning/10"
            />
            <SummaryCard
              icon={<MailWarning className="h-5 w-5" />}
              label="Breached Accounts"
              value={demoSummary.breachedAccounts}
              color="text-danger"
              bg="bg-danger/10"
            />
            <SummaryCard
              icon={<Link2 className="h-5 w-5" />}
              label="Suspicious URLs"
              value={demoSummary.suspiciousUrls}
              color="text-warning"
              bg="bg-warning/10"
            />
            <SummaryCard
              icon={<ShieldCheck className="h-5 w-5" />}
              label="MFA Enabled"
              value={demoSummary.mfaEnabled ? "Yes" : "No"}
              color="text-success"
              bg="bg-success/10"
            />
            <SummaryCard
              icon={<Smartphone className="h-5 w-5" />}
              label="Devices at Risk"
              value={demoSummary.devicesAtRisk}
              color="text-warning"
              bg="bg-warning/10"
            />
          </div>
        </div>

        {/* Quick Actions */}
        <Card>
          <CardHeader>
            <CardTitle>Quick Actions</CardTitle>
            <CardDescription>Run a security check or get instant help</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
              <QuickAction
                icon={<KeyRound className="h-4 w-4" />}
                label="Analyze Password"
                href="/password-checker"
              />
              <QuickAction
                icon={<Link2 className="h-4 w-4" />}
                label="Scan URL"
                href="/url-scanner"
              />
              <QuickAction
                icon={<MailWarning className="h-4 w-4" />}
                label="Check Email"
                href="/email-checker"
              />
              <QuickAction
                icon={<Bot className="h-4 w-4" />}
                label="AI Advisor"
                href="/ai-advisor"
              />
              <QuickAction
                icon={<ShieldCheck className="h-4 w-4" />}
                label="Enable MFA"
                href="/settings/security"
              />
              <QuickAction
                icon={<Siren className="h-4 w-4" />}
                label="Emergency Help"
                href="/emergency"
              />
            </div>
          </CardContent>
        </Card>

        {/* Recent Activity Feed */}
        <Card>
          <CardHeader>
            <CardTitle>Recent Activity</CardTitle>
            <CardDescription>Your latest security actions</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {demoActivity.map((activity) => (
                <div key={activity.id} className="flex items-start space-x-3">
                  <ActivityIcon type={activity.type} />
                  <div className="flex-1">
                    <p className="text-sm font-medium">{activity.description}</p>
                    <p className="text-xs text-muted-foreground">
                      {formatRelativeTime(activity.createdAt)}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </DashboardShell>
  );
}

function SummaryCard({
  icon,
  label,
  value,
  color,
  bg,
}: {
  icon: React.ReactNode;
  label: string;
  value: string | number;
  color: string;
  bg: string;
}) {
  return (
    <Card className="glass">
      <CardContent className="p-4">
        <div className={`mb-3 inline-flex rounded-lg p-2 ${bg} ${color}`}>{icon}</div>
        <div className="text-2xl font-bold">{value}</div>
        <p className="text-xs text-muted-foreground">{label}</p>
      </CardContent>
    </Card>
  );
}

function QuickAction({
  icon,
  label,
  href,
}: {
  icon: React.ReactNode;
  label: string;
  href: string;
}) {
  return (
    <Link href={href}>
      <div className="flex flex-col items-center gap-2 rounded-lg border border-white/10 p-3 text-center transition-all hover:border-primary/50 hover:bg-primary/10">
        <div className="text-primary">{icon}</div>
        <span className="text-xs font-medium">{label}</span>
      </div>
    </Link>
  );
}

function ActivityIcon({ type }: { type: string }) {
  const icons: Record<string, React.ReactNode> = {
    PASSWORD_ANALYZED: <KeyRound className="h-4 w-4 text-primary" />,
    URL_SCANNED: <Link2 className="h-4 w-4 text-warning" />,
    EMAIL_CHECKED: <MailWarning className="h-4 w-4 text-danger" />,
    MFA_ENABLED: <ShieldCheck className="h-4 w-4 text-success" />,
    REPORT_DOWNLOADED: <FileText className="h-4 w-4 text-primary" />,
  };
  return (
    <div className="flex h-8 w-8 items-center justify-center rounded-full bg-white/5">
      {icons[type] || <Shield className="h-4 w-4 text-muted-foreground" />}
    </div>
  );
}