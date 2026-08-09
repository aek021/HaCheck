"use client";

import { useState } from "react";
import { DashboardShell } from "@/components/dashboard/dashboard-shell";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { checkEmailBreach, type BreachInfo } from "@/lib/security";
import { toast } from "sonner";
import {
  MailWarning,
  ShieldCheck,
  Check,
  AlertTriangle,
  RefreshCcw,
  KeyRound,
  Save,
  Chrome,
  Info,
  Calendar,
  Database,
} from "lucide-react";

export default function EmailCheckerPage() {
  const [email, setEmail] = useState("");
  const [result, setResult] = useState<BreachInfo | null>(null);
  const [checking, setChecking] = useState(false);

  const handleCheck = () => {
    // Validate email
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email)) {
      toast.error("Please enter a valid email address");
      return;
    }

    setChecking(true);
    // Simulate API call
    setTimeout(() => {
      const breachResult = checkEmailBreach(email);
      setResult(breachResult);
      setChecking(false);
    }, 1500);
  };

  const handleGeneratePassword = () => {
    window.open("/password-checker", "_self");
  };

  const handleSaveToPasswordManager = () => {
    window.open("https://passwords.google.com", "_blank");
  };

  return (
    <DashboardShell>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold">Email Breach Checker</h1>
          <p className="text-muted-foreground">
            Check if your email has appeared in known data breaches
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          <div className="lg:col-span-2 space-y-6">
            <Card className="glass">
              <CardHeader>
                <CardTitle>Check Your Email</CardTitle>
                <CardDescription>
                  We check your email against known data breach databases
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="relative">
                  <MailWarning className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                  <Input
                    type="email"
                    placeholder="you@example.com"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      setResult(null);
                    }}
                    className="pl-10"
                  />
                </div>

                <Button
                  onClick={handleCheck}
                  disabled={!email || checking}
                  className="w-full"
                >
                  {checking ? (
                    <>
                      <RefreshCcw className="mr-2 h-4 w-4 animate-spin" />
                      Checking breaches...
                    </>
                  ) : (
                    <>
                      <ShieldCheck className="mr-2 h-4 w-4" />
                      Check for Breaches
                    </>
                  )}
                </Button>
              </CardContent>
            </Card>

            {result && (
              <>
                {/* Result Card */}
                <Card
                  className={`glass ${
                    result.isBreached
                      ? "border-danger/50"
                      : "border-success/50"
                  }`}
                >
                  <CardContent className="p-6">
                    <div className="mb-4 flex items-center gap-3">
                      {result.isBreached ? (
                        <AlertTriangle className="h-8 w-8 text-danger" />
                      ) : (
                        <Check className="h-8 w-8 text-success" />
                      )}
                      <div>
                        <h3 className={`text-lg font-bold ${
                          result.isBreached ? "text-danger" : "text-success"
                        }`}>
                          {result.isBreached ? "Email Has Been Breached!" : "Your Email Appears Safe"}
                        </h3>
                        <p className="text-sm text-muted-foreground">
                          {result.isBreached
                            ? `Found in ${result.breachCount} data breach${result.breachCount > 1 ? "es" : ""}`
                            : "No known data breaches found for this email"}
                        </p>
                      </div>
                    </div>

                    {result.isBreached && (
                      <>
                        {/* Breach details */}
                        <div className="mb-4 space-y-3">
                          {result.breaches.map((breach, idx) => (
                            <div key={idx} className="rounded-lg border border-danger/20 bg-danger/5 p-4">
                              <div className="mb-2 flex items-center justify-between">
                                <h4 className="font-medium">{breach.name}</h4>
                                <Badge variant="danger">{breach.domain}</Badge>
                              </div>
                              <p className="mb-2 flex items-center gap-2 text-sm text-muted-foreground">
                                <Calendar className="h-4 w-4" />
                                Breach Date: {new Date(breach.date).toLocaleDateString()}
                              </p>
                              <div className="mb-2 flex items-center gap-2 text-sm text-muted-foreground">
                                <Database className="h-4 w-4" />
                                Data Exposed:
                              </div>
                              <div className="flex flex-wrap gap-2">
                                {breach.dataTypes.map((type, i) => (
                                  <Badge key={i} variant="secondary">{type}</Badge>
                                ))}
                              </div>
                              <p className="mt-2 text-xs text-muted-foreground">
                                {breach.description}
                              </p>
                            </div>
                          ))}
                        </div>

                        {/* Emergency alert */}
                        <div className="mb-4 rounded-lg border border-danger/30 bg-danger/10 p-4">
                          <h4 className="mb-2 flex items-center gap-2 font-medium text-danger">
                            <AlertTriangle className="h-4 w-4" />
                            Immediate Actions Required
                          </h4>
                          <div className="space-y-1.5 text-sm text-muted-foreground">
                            {result.recommendedActions.map((action, idx) => (
                              <div key={idx} className="flex items-start gap-2">
                                <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-danger" />
                                <span>{action}</span>
                              </div>
                            ))}
                          </div>
                        </div>
                      </>
                    )}

                    {!result.isBreached && (
                      <div className="rounded-lg border border-success/20 bg-success/5 p-4">
                        <div className="space-y-1.5 text-sm text-muted-foreground">
                          {result.recommendedActions.map((action, idx) => (
                            <div key={idx} className="flex items-start gap-2">
                              <Check className="mt-0.5 h-4 w-4 shrink-0 text-success" />
                              <span>{action}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </CardContent>
                </Card>

                {/* Action buttons */}
                <Card className="glass">
                  <CardHeader>
                    <CardTitle>Protect Your Account</CardTitle>
                    <CardDescription>
                      Take immediate steps to secure your accounts
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                      <Button onClick={handleGeneratePassword} className="w-full">
                        <KeyRound className="mr-2 h-4 w-4" />
                        Generate Strong Password
                      </Button>
                      <Button variant="outline" onClick={handleSaveToPasswordManager} className="w-full">
                        <Save className="mr-2 h-4 w-4" />
                        Save to Google Password Manager
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </>
            )}
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            <Card className="glass">
              <CardHeader>
                <CardTitle>About Breach Data</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3 text-sm text-muted-foreground">
                <div className="flex items-start gap-2">
                  <Info className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                  <span>
                    We check against known breach databases including major data leaks from companies worldwide.
                  </span>
                </div>
                <div className="flex items-start gap-2">
                  <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-success" />
                  <span>
                    Your email is checked securely. We never store your email address in our database.
                  </span>
                </div>
                <div className="flex items-start gap-2">
                  <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-warning" />
                  <span>
                    If compromised, change passwords immediately and enable MFA on all accounts.
                  </span>
                </div>
              </CardContent>
            </Card>

            <Card className="glass">
              <CardHeader>
                <CardTitle>Recent Major Breaches in Nepal</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2 text-sm text-muted-foreground">
                <p>Data breaches commonly target:</p>
                <div className="flex flex-wrap gap-2">
                  <Badge variant="secondary">Banks</Badge>
                  <Badge variant="secondary">E-commerce</Badge>
                  <Badge variant="secondary">Social Media</Badge>
                  <Badge variant="secondary">Government Sites</Badge>
                  <Badge variant="secondary">Telecom</Badge>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </DashboardShell>
  );
}