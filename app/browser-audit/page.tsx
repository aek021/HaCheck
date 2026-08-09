"use client";

import { useState } from "react";
import { DashboardShell } from "@/components/dashboard/dashboard-shell";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { toast } from "sonner";
import {
  Globe,
  Check,
  X,
  AlertTriangle,
  ShieldCheck,
  RefreshCcw,
  Download,
  Puzzle,
  Lock,
  Eye,
  Wifi,
  Chrome,
  Sparkles,
} from "lucide-react";

interface BrowserItem {
  name: string;
  enabled: boolean;
  description: string;
  critical: boolean;
}

const initialItems: BrowserItem[] = [
  { name: "Browser Version", enabled: true, description: "Chrome 126.0.6478.127 (Latest)", critical: true },
  { name: "Safe Browsing", enabled: true, description: "Enhanced protection enabled", critical: true },
  { name: "Tracking Protection", enabled: true, description: "Block third-party trackers", critical: false },
  { name: "Autofill Security", enabled: false, description: "Autofill requires extra verification", critical: false },
  { name: "Dangerous Extensions", enabled: false, description: "1 extension flagged as risky", critical: true },
  { name: "Saved Passwords", enabled: true, description: "Password manager active", critical: true },
];

export default function BrowserAuditPage() {
  const [items, setItems] = useState(initialItems);
  const [running, setRunning] = useState(false);

  const completionPercent = Math.round(
    (items.filter(i => i.enabled).length / items.length) * 100
  );

  const runAudit = () => {
    setRunning(true);
    setTimeout(() => {
      setRunning(false);
      toast.success("Browser audit completed");
    }, 2000);
  };

  const toggleItem = (name: string) => {
    setItems(items.map(item =>
      item.name === name ? { ...item, enabled: !item.enabled } : item
    ));
  };

  return (
    <DashboardShell>
      <div className="space-y-6">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <h1 className="text-2xl font-bold">Browser Security Audit</h1>
            <p className="text-muted-foreground">Analyze your browser security settings</p>
          </div>
          <Button onClick={runAudit} disabled={running}>
            <RefreshCcw className={`mr-2 h-4 w-4 ${running ? "animate-spin" : ""}`} />
            {running ? "Running Audit..." : "Run Audit"}
          </Button>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          <div className="lg:col-span-2 space-y-6">
            <Card className="glass">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Chrome className="h-5 w-5 text-primary" />
                  Chrome Browser Security
                </CardTitle>
                <CardDescription>Review and fix browser security settings</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="mb-4 flex items-center gap-4 rounded-lg border border-white/10 bg-white/5 p-4">
                  <div className="text-3xl font-bold">{completionPercent}%</div>
                  <div className="flex-1">
                    <Progress value={completionPercent} />
                    <p className={`mt-1 text-sm ${
                      completionPercent >= 80 ? "text-success" :
                      completionPercent >= 50 ? "text-warning" : "text-danger"
                    }`}>
                      {completionPercent >= 80 ? "Protected" :
                       completionPercent >= 50 ? "Getting Better" : "At Risk"}
                    </p>
                  </div>
                </div>

                <div className="space-y-3">
                  {items.map((item) => (
                    <div key={item.name} className={`rounded-lg border p-4 ${
                      item.enabled
                        ? "border-success/20 bg-success/5"
                        : "border-warning/30 bg-warning/5"
                    }`}>
                      <div className="flex items-center justify-between">
                        <div>
                          <div className="flex items-center gap-2">
                            <span className="font-medium">{item.name}</span>
                            {item.critical && !item.enabled && (
                              <Badge variant="danger">Critical</Badge>
                            )}
                          </div>
                          <p className="text-sm text-muted-foreground">{item.description}</p>
                        </div>
                        <button
                          onClick={() => toggleItem(item.name)}
                          className={`flex h-8 w-8 items-center justify-center rounded-lg transition-all ${
                            item.enabled
                              ? "bg-success/20 text-success"
                              : "bg-warning/20 text-warning"
                          }`}
                          aria-label={`Toggle ${item.name}`}
                        >
                          {item.enabled ? <Check className="h-4 w-4" /> : <X className="h-4 w-4" />}
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Recommendations */}
            <Card className="glass">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <ShieldCheck className="h-5 w-5 text-primary" />
                  Recommendations
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                {!items.find(i => i.name === "Autofill Security")?.enabled && (
                  <Recommendation
                    title="Enable Autofill Security"
                    description="Require extra verification before autofilling passwords"
                    action="Enable"
                  />
                )}
                {!items.find(i => i.name === "Dangerous Extensions")?.enabled && (
                  <Recommendation
                    title="Remove Dangerous Extension"
                    description="1 extension has been flagged as potentially harmful"
                    action="Review"
                  />
                )}
                <Recommendation
                  title="Update Browser"
                  description="You're running the latest version of Chrome"
                  action="Done"
                  done
                />
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            <Card className="glass">
              <CardHeader>
                <CardTitle>Browser Info</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3 text-sm">
                <InfoRow label="Browser" value="Chrome" />
                <InfoRow label="Version" value="126.0.6478.127" />
                <InfoRow label="Platform" value="Windows 11" />
                <InfoRow label="Last Audit" value="2 hours ago" />
              </CardContent>
            </Card>

            <Card className="glass">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Puzzle className="h-5 w-5 text-warning" />
                  Extensions
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                <div className="flex items-center justify-between rounded-lg border border-white/10 p-3">
                  <div>
                    <p className="text-sm font-medium">AdBlock Plus</p>
                    <p className="text-xs text-muted-foreground">Safe</p>
                  </div>
                  <Badge variant="success">Safe</Badge>
                </div>
                <div className="flex items-center justify-between rounded-lg border border-danger/20 bg-danger/5 p-3">
                  <div>
                    <p className="text-sm font-medium">Free VPN Pro</p>
                    <p className="text-xs text-muted-foreground">Flagged as risky</p>
                  </div>
                  <Badge variant="danger">Risky</Badge>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </DashboardShell>
  );
}

function InfoRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center justify-between">
      <span className="text-muted-foreground">{label}</span>
      <span className="font-medium">{value}</span>
    </div>
  );
}

function Recommendation({
  title,
  description,
  action,
  done = false,
}: {
  title: string;
  description: string;
  action: string;
  done?: boolean;
}) {
  return (
    <div className="flex items-center justify-between rounded-lg border border-white/10 p-3">
      <div className="flex-1">
        <p className="text-sm font-medium">{title}</p>
        <p className="text-xs text-muted-foreground">{description}</p>
      </div>
      <Button variant={done ? "ghost" : "default"} size="sm" disabled={done}>
        {done ? <Check className="mr-1 h-3 w-3" /> : null}
        {action}
      </Button>
    </div>
  );
}