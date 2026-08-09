"use client";

import { useState } from "react";
import { DashboardShell } from "@/components/dashboard/dashboard-shell";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Textarea } from "@/components/ui/textarea";
import { analyzeScamMessage, type ScamAnalysis } from "@/lib/security";
import { toast } from "sonner";
import {
  MessageSquareWarning,
  ShieldCheck,
  AlertTriangle,
  Siren,
  Ban,
  Flag,
  UserX,
  Check,
  Info,
  Phone,
  Mail,
  MessageCircle,
  Facebook,
  Sparkles,
} from "lucide-react";

export default function ScamAnalyzerPage() {
  const [message, setMessage] = useState("");
  const [platform, setPlatform] = useState("auto");
  const [analysis, setAnalysis] = useState<ScamAnalysis | null>(null);

  const handleAnalyze = () => {
    if (!message.trim()) {
      toast.error("Please paste a message to analyze");
      return;
    }

    if (message.length < 20) {
      toast.error("Message is too short to analyze. Please provide more content.");
      return;
    }

    const result = analyzeScamMessage(message);
    setAnalysis(result);
  };

  const getRiskVariant = (risk: string) => {
    switch (risk) {
      case "LOW": return "success";
      case "MEDIUM": return "warning";
      case "HIGH": return "danger";
      case "CRITICAL": return "danger";
      default: return "secondary";
    }
  };

  const handleReport = () => {
    toast.info("Reporting scam...");
    window.open("https://cyberbureau.nepalpolice.gov.np", "_blank");
  };

  const handleBlock = () => {
    toast.success("Instructions: Block this sender immediately");
  };

  const handleContactExpert = () => {
    window.open("/contact-expert", "_self");
  };

  const platforms = [
    { id: "auto", label: "Auto Detect", icon: Sparkles },
    { id: "sms", label: "SMS", icon: MessageCircle },
    { id: "email", label: "Email", icon: Mail },
    { id: "whatsapp", label: "WhatsApp", icon: MessageCircle },
    { id: "facebook", label: "Facebook", icon: Facebook },
  ];

  return (
    <DashboardShell>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold">Scam Message Analyzer</h1>
          <p className="text-muted-foreground">
            Paste suspicious SMS, email, or social media messages to detect scams
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          <div className="lg:col-span-2 space-y-6">
            <Card className="glass">
              <CardHeader>
                <CardTitle>Message Analysis</CardTitle>
                <CardDescription>
                  Select platform and paste the message you received
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {/* Platform selector */}
                <div className="flex flex-wrap gap-2">
                  {platforms.map((p) => {
                    const Icon = p.icon;
                    return (
                      <button
                        key={p.id}
                        onClick={() => setPlatform(p.id)}
                        className={`flex items-center gap-2 rounded-lg border px-3 py-2 text-sm transition-all ${
                          platform === p.id
                            ? "border-primary/50 bg-primary/10 text-primary"
                            : "border-white/10 hover:border-primary/30"
                        }`}
                      >
                        <Icon className="h-4 w-4" />
                        {p.label}
                      </button>
                    );
                  })}
                </div>

                <Textarea
                  placeholder="Paste the suspicious message here..."
                  value={message}
                  onChange={(e) => {
                    setMessage(e.target.value);
                    setAnalysis(null);
                  }}
                  rows={8}
                  className="resize-none"
                />

                <div className="flex flex-col gap-2 sm:flex-row">
                  <Button onClick={handleAnalyze} disabled={!message} className="flex-1">
                    <Sparkles className="mr-2 h-4 w-4" />
                    Analyze Message
                  </Button>
                  <Button
                    variant="outline"
                    onClick={() => {
                      setMessage("");
                      setAnalysis(null);
                    }}
                  >
                    Clear
                  </Button>
                </div>
              </CardContent>
            </Card>

            {analysis && (
              <>
                {/* Risk level alert */}
                <Card className={`glass ${
                  analysis.riskLevel === "CRITICAL" ? "border-danger/50" :
                  analysis.riskLevel === "HIGH" ? "border-warning/50" :
                  "border-success/50"
                }`}>
                  <CardContent className="p-6">
                    <div className="flex items-center gap-4">
                      {analysis.riskLevel === "LOW" ? (
                        <ShieldCheck className="h-10 w-10 text-success" />
                      ) : (
                        <AlertTriangle className="h-10 w-10 text-warning" />
                      )}
                      <div>
                        <h3 className={`text-lg font-bold ${
                          analysis.riskLevel === "LOW" ? "text-success" : "text-warning"
                        }`}>
                          Scam Probability: {analysis.scamProbability}%
                        </h3>
                        <Badge variant={getRiskVariant(analysis.riskLevel)}>
                          {analysis.riskLevel} Risk
                        </Badge>
                      </div>
                    </div>

                    <p className="mt-4 text-sm text-muted-foreground">{analysis.explanation}</p>

                    {/* Detected signals */}
                    {analysis.detectedSignals.length > 0 && (
                      <div className="mt-4">
                        <h4 className="mb-2 flex items-center gap-2 text-sm font-medium text-warning">
                          <AlertTriangle className="h-4 w-4" />
                          Detected Scam Signals
                        </h4>
                        <div className="space-y-2">
                          {analysis.detectedSignals.map((signal, idx) => (
                            <div key={idx} className="flex items-start gap-2 rounded-lg border border-warning/20 bg-warning/5 p-3 text-sm">
                              <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-warning" />
                              <span className="text-muted-foreground">{signal}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* Recommended actions */}
                    <div className="mt-4">
                      <h4 className="mb-2 flex items-center gap-2 text-sm font-medium text-primary">
                        <ShieldCheck className="h-4 w-4" />
                        Recommended Actions
                      </h4>
                      <div className="space-y-2">
                        {analysis.recommendedActions.map((action, idx) => (
                          <div key={idx} className="flex items-start gap-2 text-sm text-muted-foreground">
                            <Check className="mt-0.5 h-4 w-4 shrink-0 text-success" />
                            <span>{action}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* Action buttons */}
                <Card className="glass">
                  <CardHeader>
                    <CardTitle>Take Action</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                      <Button variant="outline" onClick={handleBlock}>
                        <Ban className="mr-2 h-4 w-4" />
                        Block Sender
                      </Button>
                      <Button variant="danger" onClick={handleReport}>
                        <Flag className="mr-2 h-4 w-4" />
                        Report Scam
                      </Button>
                      <Button variant="outline" onClick={handleContactExpert}>
                        <UserX className="mr-2 h-4 w-4" />
                        Contact Expert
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
                <CardTitle>Common Scam Types in Nepal</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3 text-sm text-muted-foreground">
                <ScamType icon={<Phone className="h-4 w-4 text-danger" />} title="OTP Phishing">
                  Fake bank messages asking for OTP or verification codes
                </ScamType>
                <ScamType icon={<MessageCircle className="h-4 w-4 text-warning" />} title="WhatsApp Fraud">
                  Scammers impersonating family or authorities
                </ScamType>
                <ScamType icon={<Facebook className="h-4 w-4 text-primary" />} title="Facebook Hijacking">
                  Fake friend requests or prize notifications
                </ScamType>
                <ScamType icon={<Mail className="h-4 w-4 text-warning" />} title="Phishing Emails">
                  Fake bank, government, or delivery notifications
                </ScamType>
                <ScamType icon={<Siren className="h-4 w-4 text-danger" />} title="Lottery Scams">
                  "You won a prize" messages requesting payment
                </ScamType>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </DashboardShell>
  );
}

function ScamType({
  icon,
  title,
  children,
}: {
  icon: React.ReactNode;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex items-start gap-2">
      <span className="mt-0.5 shrink-0">{icon}</span>
      <div>
        <p className="font-medium text-foreground">{title}</p>
        <p className="text-xs">{children}</p>
      </div>
    </div>
  );
}