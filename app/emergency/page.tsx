"use client";

import { useState } from "react";
import { DashboardShell } from "@/components/dashboard/dashboard-shell";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { toast } from "sonner";
import {
  Siren,
  ShieldCheck,
  AlertTriangle,
  Phone,
  User,
  ExternalLink,
  FileText,
  KeyRound,
  Save,
  MessageCircle,
  Flag,
  Lock,
  Mail,
  MapPin,
} from "lucide-react";
import Link from "next/link";

export default function EmergencyPage() {
  const [activeEmergency, setActiveEmergency] = useState<string | null>(null);

  const handleGeneratePassword = () => {
    window.open("/password-checker", "_self");
  };

  const handleSaveToPasswordManager = () => {
    window.open("https://passwords.google.com", "_blank");
  };

  const emergencyScenarios = [
    {
      id: "hacked",
      title: "My Account Was Hacked",
      description: "Immediate steps to secure your compromised accounts",
      actions: [
        "Change your password immediately",
        "Log out of all devices",
        "Check for unauthorized activity",
        "Enable MFA for extra protection",
        "Report the incident to Cyber Bureau",
      ],
      color: "danger",
    },
    {
      id: "scammed",
      title: "I've Been Scammed",
      description: "Financial fraud or scam - act fast to minimize damage",
      actions: [
        "Contact your bank immediately",
        "Freeze affected accounts/cards",
        "Save all communication evidence",
        "Report to Nepal Police Cyber Bureau",
        "Submit a complaint via Hello Sarkar",
      ],
      color: "warning",
    },
    {
      id: "phished",
      title: "I Fell for a Phishing Attack",
      description: "Entered credentials on a fake website",
      actions: [
        "Change your password on the real website",
        "Check for unauthorized login attempts",
        "Remove the suspicious email/message",
        "Enable MFA on your account",
        "Save new password securely",
      ],
      color: "warning",
    },
    {
      id: "identity",
      title: "Identity Theft",
      description: "Someone is using my personal information",
      actions: [
        "Gather all evidence of identity misuse",
        "Report to Nepal Police immediately",
        "Contact your bank and financial institutions",
        "Change security questions and passwords",
        "Submit formal complaint via Hello Sarkar",
      ],
      color: "danger",
    },
  ];

  return (
    <DashboardShell>
      <div className="space-y-6">
        {/* Emergency Header */}
        <div className="rounded-2xl border border-danger/50 bg-gradient-to-r from-danger/20 via-danger/10 to-transparent p-6">
          <div className="flex items-start gap-4">
            <div className="relative">
              <Siren className="h-12 w-12 text-danger" />
              <div className="absolute -inset-1 rounded-full border border-danger/50 animate-pulse-ring" />
            </div>
            <div className="flex-1">
              <h1 className="text-2xl font-bold text-danger">Need Immediate Cyber Help?</h1>
              <p className="mt-2 text-muted-foreground">
                If you have been hacked, scammed, financially defrauded, or targeted by phishing,
                contact official Nepal cyber authorities immediately.
              </p>
              <div className="mt-4 flex flex-wrap gap-3">
                <Button
                  onClick={() => window.open("https://hellosarkar.gov.np", "_blank")}
                  className="bg-danger hover:bg-danger/90"
                >
                  <ExternalLink className="mr-2 h-4 w-4" />
                  Hello Sarkar
                </Button>
                <Button
                  onClick={() => window.open("https://cyberbureau.nepalpolice.gov.np", "_blank")}
                  variant="outline"
                  className="border-danger/50 text-danger hover:bg-danger/10"
                >
                  <Flag className="mr-2 h-4 w-4" />
                  Nepal Police Cyber Bureau
                </Button>
                <Link href="/contact-expert">
                  <Button variant="outline">
                    <User className="mr-2 h-4 w-4" />
                    Contact Cyber Expert
                  </Button>
                </Link>
                <Link href="/emergency/recovery-guide">
                  <Button variant="outline">
                    <FileText className="mr-2 h-4 w-4" />
                    Emergency Recovery Guide
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Emergency scenarios */}
        <div>
          <h2 className="mb-4 text-xl font-semibold">Select Your Situation</h2>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {emergencyScenarios.map((scenario) => (
              <Card
                key={scenario.id}
                className={`glass cursor-pointer transition-all hover:border-primary/50 ${
                  activeEmergency === scenario.id ? "border-primary/50 bg-primary/5" : ""
                }`}
                onClick={() => setActiveEmergency(activeEmergency === scenario.id ? null : scenario.id)}
              >
                <CardContent className="p-5">
                  <div className="flex items-start justify-between">
                    <div>
                      <h3 className="mb-1 font-semibold">{scenario.title}</h3>
                      <p className="text-sm text-muted-foreground">{scenario.description}</p>
                    </div>
                    <Badge variant={scenario.color === "danger" ? "danger" : "warning"}>
                      {scenario.color === "danger" ? "Critical" : "High Priority"}
                    </Badge>
                  </div>

                  {activeEmergency === scenario.id && (
                    <div className="mt-4 space-y-2">
                      {scenario.actions.map((action, idx) => (
                        <div key={idx} className="flex items-start gap-2 text-sm">
                          <span className={`mt-1 h-1.5 w-1.5 shrink-0 rounded-full ${
                            scenario.color === "danger" ? "bg-danger" : "bg-warning"
                          }`} />
                          <span className="text-muted-foreground">{action}</span>
                        </div>
                      ))}
                    </div>
                  )}
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Immediate actions panel */}
        <Card className="glass border-danger/30">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-danger">
              <AlertTriangle className="h-5 w-5" />
              High Risk? Take These Actions Now
            </CardTitle>
            <CardDescription>
              5 critical steps to protect yourself
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 gap-3 lg:grid-cols-2">
              <div className="space-y-3">
                <StepCard
                  number="1"
                  title="Close & Secure"
                  description="Close any suspicious websites or apps immediately"
                  icon={<Lock className="h-5 w-5" />}
                />
                <StepCard
                  number="2"
                  title="Change Passwords"
                  description="Generate a strong new password and update affected accounts"
                  icon={<KeyRound className="h-5 w-5" />}
                />
                <StepCard
                  number="3"
                  title="Enable MFA"
                  description="Add an extra layer of security to your accounts"
                  icon={<ShieldCheck className="h-5 w-5" />}
                />
              </div>
              <div className="space-y-3">
                <StepCard
                  number="4"
                  title="Save New Password"
                  description="Store your new password securely in Google Password Manager"
                  icon={<Save className="h-5 w-5" />}
                />
                <StepCard
                  number="5"
                  title="Report Incident"
                  description="Contact Nepal Police Cyber Bureau or Hello Sarkar"
                  icon={<MessageCircle className="h-5 w-5" />}
                />
              </div>
            </div>

            <div className="mt-6 flex flex-col gap-2 sm:flex-row">
              <Button onClick={handleGeneratePassword} className="flex-1">
                <KeyRound className="mr-2 h-4 w-4" />
                Generate Secure Password
              </Button>
              <Button variant="outline" onClick={handleSaveToPasswordManager} className="flex-1">
                <Save className="mr-2 h-4 w-4" />
                Save to Google Password Manager
              </Button>
              <Button
                variant="danger"
                onClick={() => window.open("https://cyberbureau.nepalpolice.gov.np", "_blank")}
                className="flex-1"
              >
                <Flag className="mr-2 h-4 w-4" />
                Report to Cyber Bureau
              </Button>
              <Button
                variant="outline"
                onClick={() => window.open("https://hellosarkar.gov.np", "_blank")}
                className="flex-1"
              >
                <ExternalLink className="mr-2 h-4 w-4" />
                Submit via Hello Sarkar
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Official contact information */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          <Card className="glass">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Phone className="h-5 w-5 text-primary" />
                Nepal Police Cyber Bureau
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3 text-sm text-muted-foreground">
              <div className="flex items-center gap-2">
                <Phone className="h-4 w-4" />
                <span>Hotline: 9851286777</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="h-4 w-4" />
                <span>cyberbureau@nepalpolice.gov.np</span>
              </div>
              <div className="flex items-center gap-2">
                <MapPin className="h-4 w-4" />
                <span>Kathmandu, Nepal</span>
              </div>
              <Button
                variant="outline"
                className="w-full"
                onClick={() => window.open("https://cyberbureau.nepalpolice.gov.np", "_blank")}
              >
                <ExternalLink className="mr-2 h-4 w-4" />
                Visit Website
              </Button>
            </CardContent>
          </Card>

          <Card className="glass">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <MessageCircle className="h-5 w-5 text-primary" />
                Hello Sarkar
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3 text-sm text-muted-foreground">
              <p>
                Nepal Government's official digital platform for citizen services
                and complaints. Submit cyber crime complaints online.
              </p>
              <Button
                variant="outline"
                className="w-full"
                onClick={() => window.open("https://hellosarkar.gov.np", "_blank")}
              >
                <ExternalLink className="mr-2 h-4 w-4" />
                Visit Hello Sarkar
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </DashboardShell>
  );
}

function StepCard({
  number,
  title,
  description,
  icon,
}: {
  number: string;
  title: string;
  description: string;
  icon: React.ReactNode;
}) {
  return (
    <div className="flex items-start gap-3 rounded-lg border border-white/10 bg-white/5 p-4">
      <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-danger/20 text-sm font-bold text-danger">
        {number}
      </div>
      <div className="flex-1">
        <div className="flex items-center gap-2">
          <span className="text-danger">{icon}</span>
          <h4 className="text-sm font-medium">{title}</h4>
        </div>
        <p className="mt-1 text-xs text-muted-foreground">{description}</p>
      </div>
    </div>
  );
}