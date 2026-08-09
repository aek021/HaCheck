"use client";

import { DashboardShell } from "@/components/dashboard/dashboard-shell";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { CircularProgress } from "@/components/ui/circular-progress";
import {
  ShieldCheck,
  KeyRound,
  Link2,
  MailWarning,
  Bot,
  Siren,
  TrendingUp,
  CheckCircle2,
  Sparkles,
} from "lucide-react";
import Link from "next/link";

export default function DemoDashboardPage() {
  return (
    <DashboardShell>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold">Demo Dashboard</h1>
            <p className="text-muted-foreground">Explore CyberShield Nepal's features</p>
          </div>
          <Badge variant="info" className="flex items-center gap-1">
            <Sparkles className="h-3 w-3" />
            Demo Mode
          </Badge>
        </div>

        {/* Demo banner */}
        <div className="rounded-2xl border border-primary/30 bg-gradient-to-r from-primary/20 via-primary/10 to-transparent p-6">
          <h2 className="mb-2 text-xl font-bold">Welcome to the Demo!</h2>
          <p className="mb-4 text-sm text-muted-foreground">
            This is a preview of the CyberShield Nepal dashboard. Create a free account to access all features.
          </p>
          <div className="flex flex-wrap gap-3">
            <Link href="/auth/signup">
              <Button>Create Free Account</Button>
            </Link>
            <Link href="/auth/signin">
              <Button variant="outline">Sign In</Button>
            </Link>
          </div>
        </div>

        {/* Score preview */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          <Card className="glass">
            <CardContent className="flex flex-col items-center justify-center p-8">
              <CircularProgress value={72} size={180}>
                <span className="text-4xl font-bold">72</span>
                <span className="text-sm text-muted-foreground">Security Score</span>
                <Badge variant="success" className="mt-2">Protected</Badge>
              </CircularProgress>
            </CardContent>
          </Card>

          <div className="grid grid-cols-2 gap-4 lg:col-span-2">
            <DemoMetric icon={<KeyRound className="h-5 w-5" />} label="Password Scanner" value="Local & Private" color="text-primary" />
            <DemoMetric icon={<Link2 className="h-5 w-5" />} label="URL Scanner" value="Phishing Detection" color="text-warning" />
            <DemoMetric icon={<MailWarning className="h-5 w-5" />} label="Email Breach" value="Real-time Checks" color="text-danger" />
            <DemoMetric icon={<Bot className="h-5 w-5" />} label="AI Advisor" value="24/7 Available" color="text-success" />
          </div>
        </div>

        {/* Feature links */}
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
          {[
            { icon: <KeyRound className="h-4 w-4" />, label: "Password Checker", href: "/password-checker" },
            { icon: <Link2 className="h-4 w-4" />, label: "URL Scanner", href: "/url-scanner" },
            { icon: <MailWarning className="h-4 w-4" />, label: "Email Breach", href: "/email-checker" },
            { icon: <Bot className="h-4 w-4" />, label: "AI Advisor", href: "/ai-advisor" },
            { icon: <ShieldCheck className="h-4 w-4" />, label: "Learning", href: "/learning" },
            { icon: <Siren className="h-4 w-4" />, label: "Emergency", href: "/emergency" },
          ].map((feature, i) => (
            <Link key={i} href={feature.href}>
              <div className="flex flex-col items-center gap-2 rounded-lg border border-white/10 p-3 text-center transition-all hover:border-primary/50 hover:bg-primary/10">
                <div className="text-primary">{feature.icon}</div>
                <span className="text-xs font-medium">{feature.label}</span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </DashboardShell>
  );
}

function DemoMetric({
  icon,
  label,
  value,
  color,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
  color: string;
}) {
  return (
    <Card className="glass">
      <CardContent className="p-4">
        <div className={`mb-2 ${color}`}>{icon}</div>
        <div className="text-sm font-medium">{value}</div>
        <p className="text-xs text-muted-foreground">{label}</p>
      </CardContent>
    </Card>
  );
}