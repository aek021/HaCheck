"use client";

import { useState } from "react";
import { DashboardShell } from "@/components/dashboard/dashboard-shell";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { CircularProgress } from "@/components/ui/circular-progress";
import { analyzeUrl, type UrlAnalysis } from "@/lib/security";
import { toast } from "sonner";
import {
  Link2,
  ShieldCheck,
  AlertTriangle,
  Siren,
  Copy,
  Flag,
  Info,
  Check,
  X,
  Globe,
  Lock,
  ExternalLink,
} from "lucide-react";

export default function UrlScannerPage() {
  const [url, setUrl] = useState("");
  const [analysis, setAnalysis] = useState<UrlAnalysis | null>(null);
  const [copied, setCopied] = useState(false);

  const handleScan = () => {
    if (!url) {
      toast.error("Please enter a URL to scan");
      return;
    }

    // Validate URL format
    const urlPattern = /^(https?:\/\/)?([\da-z.-]+)\.([a-z.]{2,6})([/\w .-]*)*\/?$/i;
    if (!urlPattern.test(url)) {
      toast.error("Please enter a valid URL (e.g., https://example.com)");
      return;
    }

    const result = analyzeUrl(url);
    setAnalysis(result);
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(url);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
    toast.success("URL copied to clipboard");
  };

  const handleReport = () => {
    toast.info("Reporting malicious website...");
    window.open("https://cyberbureau.nepalpolice.gov.np", "_blank");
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

  return (
    <DashboardShell>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold">Phishing URL Scanner</h1>
          <p className="text-muted-foreground">
            Scan URLs for phishing, malicious content, and security risks
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          <div className="lg:col-span-2 space-y-6">
            <Card className="glass">
              <CardHeader>
                <CardTitle>Enter URL to Scan</CardTitle>
                <CardDescription>
                  Paste a website URL to check if it's safe
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="relative">
                  <Link2 className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                  <Input
                    placeholder="https://example.com"
                    value={url}
                    onChange={(e) => {
                      setUrl(e.target.value);
                      setAnalysis(null);
                    }}
                    className="pl-10"
                  />
                </div>

                <div className="flex flex-col gap-2 sm:flex-row">
                  <Button onClick={handleScan} disabled={!url} className="flex-1">
                    <Globe className="mr-2 h-4 w-4" />
                    Scan URL
                  </Button>
                  <Button variant="outline" onClick={handleCopy} disabled={!url}>
                    <Copy className="mr-2 h-4 w-4" />
                    {copied ? "Copied!" : "Copy URL"}
                  </Button>
                </div>
              </CardContent>
            </Card>

            {analysis && (
              <>
                {/* Emergency alert for dangerous URLs */}
                {(analysis.riskLevel === "HIGH" || analysis.riskLevel === "CRITICAL") && (
                  <Card className="glass border-danger/50 bg-danger/10">
                    <CardContent className="p-6">
                      <div className="mb-4 flex items-center gap-2">
                        <Siren className="h-6 w-6 text-danger" />
                        <h3 className="text-lg font-bold text-danger">High Risk Detected</h3>
                      </div>
                      <p className="mb-4 text-sm text-muted-foreground">
                        This website may steal your credentials. Do not visit it.
                      </p>
                      <div className="space-y-2 text-sm">
                        <ActionLine>Close this website immediately</ActionLine>
                        <ActionLine>Change your password for any accounts</ActionLine>
                        <ActionLine>Save new passwords securely</ActionLine>
                        <ActionLine>Enable MFA on your accounts</ActionLine>
                        <ActionLine>Report this incident to authorities</ActionLine>
                      </div>
                    </CardContent>
                  </Card>
                )}

                <Card className="glass">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      Scan Results
                      <Badge variant={getRiskVariant(analysis.riskLevel)}>
                        {analysis.riskLevel}
                      </Badge>
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                      <div className="flex flex-col items-center justify-center rounded-lg border border-white/10 p-6">
                        <CircularProgress
                          value={analysis.score}
                          size={140}
                          color={
                            analysis.riskLevel === "LOW" ? "hsl(158 64% 52%)" :
                            analysis.riskLevel === "MEDIUM" ? "hsl(38 92% 50%)" :
                            "hsl(0 84% 60%)"
                          }
                        >
                          <span className="text-3xl font-bold">{analysis.score}</span>
                          <span className="text-xs text-muted-foreground">Risk Score</span>
                        </CircularProgress>
                        <p className="mt-4 text-sm font-medium">{analysis.reputation}</p>
                      </div>

                    <div className="space-y-3">
                        <CheckItem
                          label="HTTPS"
                          value={analysis.isHttps ? "Secure" : "Not Secure"}
                          positive={analysis.isHttps}
                        />
                        {analysis.isTrustedDomain && (
                          <CheckItem
                            label="Trusted Domain"
                            value={analysis.isTrustedDomain ? "Recognized" : "Unknown"}
                            positive={true}
                          />
                        )}
                        <CheckItem
                          label="Typosquatting"
                          value={analysis.typosquatting ? "Detected" : "None"}
                          positive={!analysis.typosquatting}
                        />
                        <CheckItem
                          label="Homograph Attack"
                          value={analysis.homograph ? "Detected" : "None"}
                          positive={!analysis.homograph}
                        />
                        <CheckItem
                          label="Suspicious Keywords"
                          value={analysis.suspiciousKeywords ? "Present" : "None"}
                          positive={!analysis.suspiciousKeywords}
                        />
                        <CheckItem
                          label="URL Structure"
                          value={analysis.urlStructure}
                          positive={!analysis.urlStructure.includes("Unusually") && !analysis.urlStructure.includes("raw IP") && !analysis.urlStructure.includes("@")}
                        />
                      </div>
                    </div>

                    <div className="mt-6 rounded-lg border border-white/10 bg-white/5 p-4">
                      <div className="mb-2 flex items-center gap-2 text-sm font-medium">
                        <Info className="h-4 w-4 text-primary" />
                        Risk Explanation
                      </div>
                      <p className="text-sm text-muted-foreground">{analysis.explanation}</p>
                    </div>

                    <div className="mt-4 flex flex-col gap-2 sm:flex-row">
                      <Button variant="danger" className="flex-1" onClick={handleReport}>
                        <Flag className="mr-2 h-4 w-4" />
                        Report Website
                      </Button>
                      <Button variant="outline" className="flex-1" onClick={() => toast.info("Learning why this URL is risky")}>
                        <Info className="mr-2 h-4 w-4" />
                        Learn Why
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
                <CardTitle>URL Safety Tips</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3 text-sm text-muted-foreground">
                <UrlTip icon={<ShieldCheck className="h-4 w-4 text-success" />}>
                  Always check for "https://" and the padlock icon
                </UrlTip>
                <UrlTip icon={<AlertTriangle className="h-4 w-4 text-warning" />}>
                  Look for spelling errors in domain names
                </UrlTip>
                <UrlTip icon={<Lock className="h-4 w-4 text-primary" />}>
                  Be cautious with shortened URLs (bit.ly, tinyurl)
                </UrlTip>
                <UrlTip icon={<ExternalLink className="h-4 w-4 text-warning" />}>
                  Hover over links to preview the true destination
                </UrlTip>
                <UrlTip icon={<Siren className="h-4 w-4 text-danger" />}>
                  Report suspicious websites to Cyber Bureau
                </UrlTip>
              </CardContent>
            </Card>

            <Card className="glass">
              <CardHeader>
                <CardTitle>Quick Actions</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                <Button variant="outline" className="w-full" onClick={handleReport}>
                  <Flag className="mr-2 h-4 w-4" />
                  Report to Cyber Bureau
                </Button>
                <a href="https://hellosarkar.gov.np" target="_blank" rel="noopener noreferrer">
                  <Button variant="outline" className="w-full">
                    <ExternalLink className="mr-2 h-4 w-4" />
                    Submit via Hello Sarkar
                  </Button>
                </a>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </DashboardShell>
  );
}

function CheckItem({
  label,
  value,
  positive,
}: {
  label: string;
  value: string;
  positive: boolean;
}) {
  return (
    <div className="flex items-center justify-between rounded-lg border border-white/10 px-3 py-2">
      <span className="text-sm text-muted-foreground">{label}</span>
      <span className={`flex items-center gap-1.5 text-sm font-medium ${positive ? "text-foreground" : "text-warning"}`}>
        {positive ? <Check className="h-3.5 w-3.5 text-success" /> : <X className="h-3.5 w-3.5 text-danger" />}
        {value}
      </span>
    </div>
  );
}

function UrlTip({ icon, children }: { icon: React.ReactNode; children: React.ReactNode }) {
  return (
    <div className="flex items-start gap-2">
      <span className="mt-0.5 shrink-0">{icon}</span>
      <span>{children}</span>
    </div>
  );
}

function ActionLine({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex items-center gap-2 text-danger">
      <AlertTriangle className="h-4 w-4 shrink-0" />
      <span>{children}</span>
    </div>
  );
}