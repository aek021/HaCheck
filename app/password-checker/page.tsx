"use client";

import { useState } from "react";
import { DashboardShell } from "@/components/dashboard/dashboard-shell";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { CircularProgress } from "@/components/ui/circular-progress";
import { analyzePassword, generatePassword, type PasswordAnalysis } from "@/lib/security";
import {
  Eye,
  EyeOff,
  Copy,
  Check,
  RefreshCcw,
  KeyRound,
  ShieldCheck,
  AlertTriangle,
  Info,
  Wand2,
  Save,
  Lock,
  Sparkles,
  Chrome,
} from "lucide-react";
import { toast } from "sonner";

export default function PasswordCheckerPage() {
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [analysis, setAnalysis] = useState<PasswordAnalysis | null>(null);
  const [generatedPassword, setGeneratedPassword] = useState("");
  const [showWizard, setShowWizard] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleAnalyze = () => {
    if (!password) {
      toast.error("Please enter a password to analyze");
      return;
    }
    const result = analyzePassword(password);
    setAnalysis(result);
    if (result.strength === "WEAK") {
      setShowWizard(true);
    } else {
      setShowWizard(false);
    }
  };

  const handleGenerate = () => {
    const pwd = generatePassword({
      length: 16,
      uppercase: true,
      lowercase: true,
      numbers: true,
      symbols: true,
      pronounceable: false,
      passphrase: false,
    });
    setGeneratedPassword(pwd);
    setPassword(pwd);
    setShowWizard(false);
    toast.success("Strong password generated!");
    handleCopy(pwd);
  };

  const handleCopy = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
    toast.success("Copied to clipboard");
  };

  const handleSaveToPasswordManager = () => {
    toast.info("Opening Google Password Manager...");
    window.open("https://passwords.google.com", "_blank");
  };

  return (
    <DashboardShell>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold">Password Analyzer</h1>
          <p className="text-muted-foreground">
            Check password strength locally. Your password is never transmitted or stored.
          </p>
        </div>

        {/* Privacy notice */}
        <div className="flex items-center gap-3 rounded-lg border border-primary/30 bg-primary/10 p-4">
          <Lock className="h-5 w-5 text-primary" />
          <p className="text-sm">
            <span className="font-medium">Privacy First:</span> Password analysis happens
            entirely in your browser. Your password is never sent to our servers or stored.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          {/* Input section */}
          <div className="lg:col-span-2 space-y-6">
            <Card className="glass">
              <CardHeader>
                <CardTitle>Enter Password to Analyze</CardTitle>
                <CardDescription>
                  Type or paste a password to check its strength
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="relative">
                  <Input
                    type={showPassword ? "text" : "password"}
                    placeholder="Enter password to analyze..."
                    value={password}
                    onChange={(e) => {
                      setPassword(e.target.value);
                      setAnalysis(null);
                    }}
                    className="pr-16 text-lg"
                  />
                  <div className="absolute right-3 top-1/2 flex -translate-y-1/2 space-x-2">
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="text-muted-foreground hover:text-foreground"
                      aria-label={showPassword ? "Hide password" : "Show password"}
                    >
                      {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                    </button>
                  </div>
                </div>

                <div className="flex flex-col gap-2 sm:flex-row">
                  <Button onClick={handleAnalyze} disabled={!password} className="flex-1">
                    <KeyRound className="mr-2 h-4 w-4" />
                    Analyze Password
                  </Button>
                  <Button variant="outline" onClick={handleGenerate}>
                    <Wand2 className="mr-2 h-4 w-4" />
                    Generate Strong
                  </Button>
                </div>

                {generatedPassword && (
                  <div className="rounded-lg border border-success/30 bg-success/10 p-4">
                    <div className="mb-2 flex items-center justify-between">
                      <span className="flex items-center gap-2 text-sm font-medium text-success">
                        <Sparkles className="h-4 w-4" />
                        Generated Password
                      </span>
                      <div className="flex gap-2">
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => handleCopy(generatedPassword)}
                        >
                          {copied ? (
                            <Check className="h-4 w-4 text-success" />
                          ) : (
                            <Copy className="h-4 w-4" />
                          )}
                        </Button>
                        <Button variant="ghost" size="sm" onClick={handleGenerate}>
                          <RefreshCcw className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <code className="flex-1 break-all rounded bg-background px-3 py-2 text-sm">
                        {generatedPassword}
                      </code>
                      <Button size="sm" onClick={handleSaveToPasswordManager}>
                        <Save className="mr-2 h-4 w-4" />
                        Save to Password Manager
                      </Button>
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Password change wizard for weak passwords */}
            {showWizard && analysis?.strength === "WEAK" && (
              <PasswordChangeWizard
                onGenerate={handleGenerate}
                onSave={handleSaveToPasswordManager}
              />
            )}

            {/* Analysis Results */}
            {analysis && (
              <Card className="glass">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    Analysis Results
                    <Badge
                      variant={
                        analysis.strength === "STRONG" ? "success" :
                        analysis.strength === "MEDIUM" ? "warning" : "danger"
                      }
                    >
                      {analysis.strength}
                    </Badge>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                    {/* Score */}
                    <div className="flex flex-col items-center justify-center rounded-lg border border-white/10 p-6">
                      <CircularProgress value={analysis.score} size={140}>
                        <span className="text-3xl font-bold">{analysis.score}</span>
                        <span className="text-xs text-muted-foreground">Score</span>
                      </CircularProgress>
                      <div className="mt-4 text-center">
                        <p className="text-sm font-medium">Estimated Crack Time</p>
                        <p className="text-lg font-bold text-primary">{analysis.crackTime}</p>
                      </div>
                    </div>

                    {/* Details */}
                    <div className="space-y-3">
                      <DetailRow label="Length" value={`${analysis.length} characters`} />
                      <DetailRow label="Entropy" value={`${analysis.entropy} bits`} />
                      <DetailRow label="Uppercase" value={analysis.hasUpperCase ? `Yes` : "No"} positive={analysis.hasUpperCase} />
                      <DetailRow label="Lowercase" value={analysis.hasLowerCase ? `Yes` : "No"} positive={analysis.hasLowerCase} />
                      <DetailRow label="Numbers" value={analysis.hasNumbers ? `Yes` : "No"} positive={analysis.hasNumbers} />
                      <DetailRow label="Symbols" value={analysis.hasSymbols ? `Yes` : "No"} positive={analysis.hasSymbols} />
                      <DetailRow label="Dictionary Words" value={analysis.hasDictionary ? `Yes` : "No"} positive={!analysis.hasDictionary} />
                      <DetailRow label="Sequential Patterns" value={analysis.hasSequential ? `Yes` : "No"} positive={!analysis.hasSequential} />
                      <DetailRow label="Repeated Characters" value={analysis.hasRepeated ? `Yes` : "No"} positive={!analysis.hasRepeated} />
                    </div>
                  </div>

                  {/* Explanation */}
                  <div className="mt-6 rounded-lg border border-white/10 bg-white/5 p-4">
                    <div className="mb-2 flex items-center gap-2 text-sm font-medium">
                      <Info className="h-4 w-4 text-primary" />
                      AI Explanation
                    </div>
                    <p className="text-sm text-muted-foreground">{analysis.explanation}</p>
                  </div>

                  {/* Suggestions */}
                  {analysis.suggestions.length > 0 && (
                    <div className="mt-4">
                      <h3 className="mb-2 flex items-center gap-2 text-sm font-medium">
                        <ShieldCheck className="h-4 w-4 text-primary" />
                        Improvement Suggestions
                      </h3>
                      <div className="space-y-2">
                        {analysis.suggestions.map((suggestion: string, i: number) => (
                          <div key={i} className={`flex items-start gap-2 rounded-lg border p-3 text-sm ${
                            analysis.score >= 70 ? "border-success/30 bg-success/5" : "border-warning/30 bg-warning/5"
                          }`}>
                            {analysis.score >= 70 ? (
                              <Check className="mt-0.5 h-4 w-4 shrink-0 text-success" />
                            ) : (
                              <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-warning" />
                            )}
                            <span className="text-muted-foreground">{suggestion}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </CardContent>
              </Card>
            )}
          </div>

          {/* Quick tips sidebar */}
          <div className="space-y-6">
            <Card className="glass">
              <CardHeader>
                <CardTitle>Password Tips</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3 text-sm text-muted-foreground">
                <Tip icon={<Lock className="h-4 w-4 text-primary" />}>
                  Use at least 12 characters with a mix of letters, numbers, and symbols
                </Tip>
                <Tip icon={<RefreshCcw className="h-4 w-4 text-warning" />}>
                  Never reuse passwords across different accounts
                </Tip>
                <Tip icon={<Chrome className="h-4 w-4 text-success" />}>
                  Save passwords securely in a password manager
                </Tip>
                <Tip icon={<ShieldCheck className="h-4 w-4 text-primary" />}>
                  Enable MFA on all accounts that support it
                </Tip>
                <Tip icon={<AlertTriangle className="h-4 w-4 text-danger" />}>
                  Avoid using personal information like birthdays or names
                </Tip>
              </CardContent>
            </Card>

            <Card className="glass">
              <CardHeader>
                <CardTitle>Quick Actions</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                <Button variant="outline" className="w-full" onClick={handleGenerate}>
                  <Wand2 className="mr-2 h-4 w-4" />
                  Generate Password
                </Button>
                <Button variant="outline" className="w-full" onClick={handleSaveToPasswordManager}>
                  <Save className="mr-2 h-4 w-4" />
                  Google Password Manager
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </DashboardShell>
  );
}

function PasswordChangeWizard({
  onGenerate,
  onSave,
}: {
  onGenerate: () => void;
  onSave: () => void;
}) {
  const steps = [
    {
      title: "Weak Password Detected",
      description: "Your password can be cracked too easily and puts your accounts at risk.",
    },
    {
      title: "Why It Matters",
      description: "Attackers use automated tools that can try millions of passwords per second. Weak passwords fall within seconds.",
    },
    {
      title: "Generate a Strong Password",
      description: "Use a random, long password with mixed characters. Never reuse passwords.",
    },
    {
      title: "Change Your Password",
      description: "Update the password on the affected website, app, or service immediately.",
    },
    {
      title: "Store It Securely",
      description: "Save your new password in a password manager to keep it safe and accessible.",
    },
  ];

  return (
    <Card className="glass border-warning/30">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-warning">
          <AlertTriangle className="h-5 w-5" />
          Password Change Assistant
        </CardTitle>
        <CardDescription>Follow these steps to secure your account</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {steps.map((step, index) => (
            <div key={index} className="flex gap-3">
              <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-warning/20 text-sm font-bold text-warning">
                {index + 1}
              </div>
              <div>
                <h4 className="text-sm font-medium">{step.title}</h4>
                <p className="mt-1 text-sm text-muted-foreground">{step.description}</p>
              </div>
            </div>
          ))}

          <div className="rounded-lg border border-primary/30 bg-primary/10 p-4">
            <h4 className="mb-2 flex items-center gap-2 text-sm font-medium text-primary">
              <ShieldCheck className="h-4 w-4" />
              Protect Your New Password
            </h4>
            <p className="mb-3 text-sm text-muted-foreground">
              Save it securely in <span className="font-medium text-foreground">Google Password Manager</span>
            </p>
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <span className="rounded bg-background px-2 py-1">Chrome</span>
              <span>→</span>
              <span className="rounded bg-background px-2 py-1">Password Manager</span>
              <span>→</span>
              <span className="rounded bg-background px-2 py-1">Add Password</span>
              <span>→</span>
              <span className="rounded bg-background px-2 py-1">Save</span>
            </div>
            <div className="mt-4 flex flex-col gap-2 sm:flex-row">
              <Button onClick={onSave} className="flex-1">
                <Chrome className="mr-2 h-4 w-4" />
                Open Google Password Manager
              </Button>
              <Button variant="outline" onClick={onGenerate}>
                <Wand2 className="mr-2 h-4 w-4" />
                Generate Strong
              </Button>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

function DetailRow({
  label,
  value,
  positive = true,
}: {
  label: string;
  value: string;
  positive?: boolean;
}) {
  return (
    <div className="flex items-center justify-between rounded-lg border border-white/10 px-3 py-2">
      <span className="text-sm text-muted-foreground">{label}</span>
      <span className={`flex items-center gap-1.5 text-sm font-medium ${positive ? "text-foreground" : "text-warning"}`}>
        {positive && <Check className="h-3.5 w-3.5 text-success" />}
        {!positive && <AlertTriangle className="h-3.5 w-3.5 text-warning" />}
        {value}
      </span>
    </div>
  );
}

function Tip({ icon, children }: { icon: React.ReactNode; children: React.ReactNode }) {
  return (
    <div className="flex items-start gap-2">
      <span className="mt-0.5 shrink-0">{icon}</span>
      <span>{children}</span>
    </div>
  );
}