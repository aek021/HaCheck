"use client";

import { useState } from "react";
import { DashboardShell } from "@/components/dashboard/dashboard-shell";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { toast } from "sonner";
import { User, Mail, Phone, FileText, Upload, Check, Camera, Download, ExternalLink, Loader2, AlertTriangle } from "lucide-react";

export default function ContactExpertPage() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showPdf, setShowPdf] = useState(false);

  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    incidentType: "PHISHING",
    description: "",
    preferredContact: "email",
  });

  const incidentTypes = [
    { id: "PHISHING", label: "Phishing" },
    { id: "FINANCIAL_FRAUD", label: "Financial Fraud" },
    { id: "ACCOUNT_BREACH", label: "Account Breach" },
    { id: "CREDENTIAL_THEFT", label: "Credential Theft" },
    { id: "SIM_SWAPPING", label: "SIM Swapping" },
    { id: "SOCIAL_MEDIA_HACK", label: "Social Media Hack" },
    { id: "OTP_FRAUD", label: "OTP Fraud" },
    { id: "OTHER", label: "Other" },
  ];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Validate
    if (!formData.fullName || !formData.email || !formData.description) {
      toast.error("Please fill in all required fields");
      setIsSubmitting(false);
      return;
    }

    // Simulate submission
    setTimeout(() => {
      setIsSubmitting(false);
      setShowPdf(true);
      toast.success("Expert request submitted successfully!");
    }, 1500);
  };

  const handleDownloadPDF = () => {
    toast.success("Incident Report PDF downloaded");
    // In production, generate actual PDF with jsPDF
  };

  return (
    <DashboardShell>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold">Contact Cyber Expert</h1>
          <p className="text-muted-foreground">Report your cybersecurity incident for expert assistance</p>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          {/* Form */}
          <div className="lg:col-span-2">
            <Card className="glass">
              <CardHeader>
                <CardTitle>Incident Report Form</CardTitle>
                <CardDescription>Provide details about your security incident</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <form onSubmit={handleSubmit}>
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div className="space-y-2">
                      <Label htmlFor="fullName">Full Name *</Label>
                      <div className="relative">
                        <User className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                        <Input
                          id="fullName"
                          placeholder="Your full name"
                          className="pl-10"
                          value={formData.fullName}
                          onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                          required
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="email">Email *</Label>
                      <div className="relative">
                        <Mail className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                        <Input
                          id="email"
                          type="email"
                          placeholder="you@example.com"
                          className="pl-10"
                          value={formData.email}
                          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                          required
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="phone">Phone Number</Label>
                      <div className="relative">
                        <Phone className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                        <Input
                          id="phone"
                          placeholder="+977 9XXXXXXXX"
                          className="pl-10"
                          value={formData.phone}
                          onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label>Incident Type *</Label>
                      <div className="grid grid-cols-2 gap-2">
                        {incidentTypes.slice(0, 4).map((type) => (
                          <button
                            key={type.id}
                            type="button"
                            onClick={() => setFormData({ ...formData, incidentType: type.id })}
                            className={`rounded-lg border px-3 py-2 text-sm transition-all ${
                              formData.incidentType === type.id
                                ? "border-primary/50 bg-primary/10 text-primary"
                                : "border-white/10 hover:border-primary/30"
                            }`}
                          >
                            {type.label}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="mt-4 space-y-2">
                    <Label htmlFor="description">Incident Description *</Label>
                    <Textarea
                      id="description"
                      placeholder="Describe what happened, when it happened, and any steps you've already taken..."
                      rows={6}
                      value={formData.description}
                      onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                      required
                    />
                  </div>

                  <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div className="space-y-2">
                      <Label>Preferred Contact Method</Label>
                      <div className="flex gap-2">
                        <button
                          type="button"
                          onClick={() => setFormData({ ...formData, preferredContact: "email" })}
                          className={`flex-1 rounded-lg border px-3 py-2 text-sm transition-all ${
                            formData.preferredContact === "email"
                              ? "border-primary/50 bg-primary/10 text-primary"
                              : "border-white/10"
                          }`}
                        >
                          <Mail className="mr-1 inline h-4 w-4" /> Email
                        </button>
                        <button
                          type="button"
                          onClick={() => setFormData({ ...formData, preferredContact: "sms" })}
                          className={`flex-1 rounded-lg border px-3 py-2 text-sm transition-all ${
                            formData.preferredContact === "sms"
                              ? "border-primary/50 bg-primary/10 text-primary"
                              : "border-white/10"
                          }`}
                        >
                          <Phone className="mr-1 inline h-4 w-4" /> SMS
                        </button>
                        <button
                          type="button"
                          onClick={() => setFormData({ ...formData, preferredContact: "phone" })}
                          className={`flex-1 rounded-lg border px-3 py-2 text-sm transition-all ${
                            formData.preferredContact === "phone"
                              ? "border-primary/50 bg-primary/10 text-primary"
                              : "border-white/10"
                          }`}
                        >
                          <Phone className="mr-1 inline h-4 w-4" /> Call
                        </button>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label>Screenshot / Document Upload</Label>
                      <label className="flex cursor-pointer items-center justify-center gap-2 rounded-lg border border-dashed border-white/20 p-4 text-sm text-muted-foreground transition-all hover:border-primary/50 hover:text-primary">
                        <Upload className="h-4 w-4" />
                        Click to upload evidence
                        <input type="file" className="hidden" accept="image/*,.pdf,.doc,.docx" />
                      </label>
                    </div>
                  </div>

                  <Button type="submit" className="mt-6 w-full" disabled={isSubmitting}>
                    {isSubmitting ? (
                      <>
                        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                        Submitting...
                      </>
                    ) : (
                      <>
                        <Check className="mr-2 h-4 w-4" />
                        Submit Incident Report
                      </>
                    )}
                  </Button>
                </form>
              </CardContent>
            </Card>

            {showPdf && (
              <Card className="glass border-success/30 bg-success/5 mt-6">
                <CardContent className="p-6 text-center">
                  <div className="mb-3 flex justify-center">
                    <FileText className="h-12 w-12 text-success" />
                  </div>
                  <h3 className="mb-2 text-lg font-bold">Incident Report Ready</h3>
                  <p className="mb-4 text-sm text-muted-foreground">
                    Your incident report has been generated. Download it for your records.
                  </p>
                  <Button onClick={handleDownloadPDF}>
                    <Download className="mr-2 h-4 w-4" />
                    Download Incident Report PDF
                  </Button>
                </CardContent>
              </Card>
            )}
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            <Card className="glass">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-danger">
                  <AlertTriangle className="h-5 w-5" />
                  Emergency?
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                <p className="text-sm text-muted-foreground">
                  If this is a time-sensitive emergency, please contact authorities directly:
                </p>
                <Button
                  className="w-full"
                  onClick={() => window.open("https://cyberbureau.nepalpolice.gov.np", "_blank")}
                >
                  <ExternalLink className="mr-2 h-4 w-4" />
                  Nepal Police Cyber Bureau
                </Button>
                <Button
                  variant="outline"
                  className="w-full"
                  onClick={() => window.open("https://hellosarkar.gov.np", "_blank")}
                >
                  <ExternalLink className="mr-2 h-4 w-4" />
                  Hello Sarkar
                </Button>
              </CardContent>
            </Card>

            <Card className="glass">
              <CardHeader>
                <CardTitle>What to Include</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2 text-sm text-muted-foreground">
                <p>• Screenshots of suspicious messages or websites</p>
                <p>• Usernames/platforms affected</p>
                <p>• Timeline of events</p>
                <p>• Any money lost or personal data exposed</p>
                <p>• Steps you've already taken</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </DashboardShell>
  );
}