"use client";

import { DashboardShell } from "@/components/dashboard/dashboard-shell";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { FileText, KeyRound, Save, ShieldCheck, AlertTriangle, Check, ExternalLink } from "lucide-react";

export default function RecoveryGuidePage() {
  const steps = [
    {
      title: "Stay Calm & Document Everything",
      description: "Take screenshots, save emails, note timestamps. This evidence is crucial for reporting.",
      icon: <FileText className="h-5 w-5" />,
    },
    {
      title: "Secure Your Accounts",
      description: "Change passwords immediately using our password checker. Enable MFA on all accounts.",
      icon: <KeyRound className="h-5 w-5" />,
    },
    {
      title: "Protect Your Passwords",
      description: "Save new passwords securely in Google Password Manager for future reference.",
      icon: <Save className="h-5 w-5" />,
    },
    {
      title: "Check for Additional Breaches",
      description: "Run our email breach checker to see if other accounts are affected.",
      icon: <ShieldCheck className="h-5 w-5" />,
    },
    {
      title: "Report to Authorities",
      description: "Contact Nepal Police Cyber Bureau or submit via Hello Sarkar with your evidence.",
      icon: <AlertTriangle className="h-5 w-5" />,
    },
  ];

  return (
    <DashboardShell>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold">Emergency Recovery Guide</h1>
          <p className="text-muted-foreground">Step-by-step guide to recover from a cyber incident</p>
        </div>

        <div className="space-y-4">
          {steps.map((step, idx) => (
            <Card key={idx} className="glass">
              <CardContent className="flex items-start gap-4 p-5">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary/20 text-primary">
                  {step.icon}
                </div>
                <div className="flex-1">
                  <div className="mb-1 flex items-center gap-2">
                    <Badge variant="secondary">Step {idx + 1}</Badge>
                    <h3 className="font-semibold">{step.title}</h3>
                  </div>
                  <p className="text-sm text-muted-foreground">{step.description}</p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <Card className="glass border-danger/30">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-danger">
              <AlertTriangle className="h-5 w-5" />
              Need Immediate Help?
            </CardTitle>
          </CardHeader>
          <CardContent className="flex flex-col gap-2 sm:flex-row">
            <Button onClick={() => window.open("https://cyberbureau.nepalpolice.gov.np", "_blank")}>
              <ExternalLink className="mr-2 h-4 w-4" />
              Nepal Police Cyber Bureau
            </Button>
            <Button variant="outline" onClick={() => window.open("https://hellosarkar.gov.np", "_blank")}>
              <ExternalLink className="mr-2 h-4 w-4" />
              Hello Sarkar
            </Button>
            <Button variant="outline">
              <FileText className="mr-2 h-4 w-4" />
              Contact Cyber Expert
            </Button>
          </CardContent>
        </Card>
      </div>
    </DashboardShell>
  );
}