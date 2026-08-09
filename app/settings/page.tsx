"use client";

import { useState } from "react";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import { DashboardShell } from "@/components/dashboard/dashboard-shell";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { toast } from "sonner";
import {
  User,
  Mail,
  Lock,
  ShieldCheck,
  Smartphone,
  Bell,
  Eye,
  EyeOff,
  KeyRound,
  Save,
  Chrome,
  Check,
  AlertTriangle,
  Download,
  Trash2,
  Loader2,
  ArrowLeft,
  ChevronRight,
  LogOut,
  RefreshCcw,
} from "lucide-react";
import Link from "next/link";

type SettingsTab = "profile" | "security" | "notifications" | "privacy" | "danger";

export default function SettingsPage() {
  const { data: session, update } = useSession();
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<SettingsTab>("profile");
  const [isLoading, setIsLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [passwordUpdated, setPasswordUpdated] = useState(false);

  const tabs = [
    { id: "profile" as const, label: "Profile", icon: User },
    { id: "security" as const, label: "Security", icon: Lock },
    { id: "notifications" as const, label: "Notifications", icon: Bell },
    { id: "privacy" as const, label: "Privacy", icon: Eye },
    { id: "danger" as const, label: "Danger Zone", icon: AlertTriangle },
  ];

  const handleUpdateProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      toast.success("Profile updated successfully");
    }, 1500);
  };

  const handleChangePassword = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      setPasswordUpdated(true);
      toast.success("Password changed successfully");
    }, 1500);
  };

  const handleExportData = () => {
    toast.success("Data export started. Check your email.");
  };

  const handleDeleteAccount = () => {
    if (confirm("Are you sure you want to delete your account? This action cannot be undone.")) {
      toast.success("Account deletion requested");
    }
  };

  return (
    <DashboardShell>
      <div className="space-y-6">
        <div className="flex items-center gap-4">
          <Link href="/dashboard" className="text-muted-foreground hover:text-foreground">
            <ArrowLeft className="h-5 w-5" />
          </Link>
          <div>
            <h1 className="text-2xl font-bold">Settings</h1>
            <p className="text-muted-foreground">Manage your account and security preferences</p>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-4">
          {/* Sidebar */}
          <div className="space-y-2">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  onClick={() => {
                    setActiveTab(tab.id);
                    setPasswordUpdated(false);
                  }}
                  className={`flex w-full items-center gap-3 rounded-lg px-3 py-2 text-sm transition-all ${
                    activeTab === tab.id
                      ? "bg-primary/10 text-primary"
                      : "text-muted-foreground hover:bg-white/5 hover:text-foreground"
                  }`}
                >
                  <Icon className="h-4 w-4" />
                  {tab.label}
                </button>
              );
            })}
          </div>

          {/* Content */}
          <div className="lg:col-span-3">
            {activeTab === "profile" && (
              <Card className="glass">
                <CardHeader>
                  <CardTitle>Profile</CardTitle>
                  <CardDescription>Update your personal information</CardDescription>
                </CardHeader>
                <CardContent>
                  <form onSubmit={handleUpdateProfile} className="space-y-4">
                    <div className="space-y-2">
                      <Label htmlFor="name">Full Name</Label>
                      <Input
                        id="name"
                        defaultValue={session?.user?.name || ""}
                        placeholder="Your name"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="email">Email</Label>
                      <Input
                        id="email"
                        type="email"
                        defaultValue={session?.user?.email || ""}
                        disabled
                      />
                      <p className="text-xs text-muted-foreground">Email cannot be changed here</p>
                    </div>
                    <Button type="submit" disabled={isLoading}>
                      {isLoading ? (
                        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      ) : (
                        <Check className="mr-2 h-4 w-4" />
                      )}
                      Save Changes
                    </Button>
                  </form>
                </CardContent>
              </Card>
            )}

            {activeTab === "security" && (
              <Card className="glass">
                <CardHeader>
                  <CardTitle>Security</CardTitle>
                  <CardDescription>Manage your password and security settings</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  {/* Change Password */}
                  <div>
                    <h3 className="mb-4 font-medium">Change Password</h3>
                    {passwordUpdated ? (
                      <div className="rounded-lg border border-success/30 bg-success/10 p-6 text-center">
                        <Check className="mx-auto mb-3 h-12 w-12 text-success" />
                        <h3 className="mb-2 text-lg font-bold">Password Updated Successfully</h3>
                        <p className="mb-4 text-sm text-muted-foreground">
                          Protect your new password by saving it in Google Password Manager
                        </p>
                        <div className="flex flex-col gap-2 sm:flex-row justify-center">
                          <Button onClick={() => window.open("https://passwords.google.com", "_blank")}>
                            <Chrome className="mr-2 h-4 w-4" />
                            Save to Google Password Manager
                          </Button>
                          <Button variant="outline">
                            Learn How
                          </Button>
                        </div>
                      </div>
                    ) : (
                      <form onSubmit={handleChangePassword} className="space-y-4">
                        <div className="space-y-2">
                          <Label>Current Password</Label>
                          <Input type="password" placeholder="Enter current password" required />
                        </div>
                        <div className="space-y-2">
                          <Label>New Password</Label>
                          <Input type="password" placeholder="Min 12 characters" required />
                        </div>
                        <div className="space-y-2">
                          <Label>Confirm New Password</Label>
                          <Input type="password" placeholder="Re-enter new password" required />
                        </div>
                        <Button type="submit" disabled={isLoading}>
                          {isLoading ? (
                            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                          ) : (
                            <Lock className="mr-2 h-4 w-4" />
                          )}
                          Change Password
                        </Button>
                      </form>
                    )}
                  </div>

                  <div className="border-t border-white/10 pt-6">
                    <h3 className="mb-4 font-medium">Active Sessions</h3>
                    <div className="space-y-3">
                      <div className="flex items-center justify-between rounded-lg border border-white/10 p-3">
                        <div className="flex items-center gap-3">
                          <div className="h-2 w-2 rounded-full bg-success" />
                          <div>
                            <p className="text-sm font-medium">Current Session</p>
                            <p className="text-xs text-muted-foreground">Windows · Chrome · Started 2 hours ago</p>
                          </div>
                        </div>
                        <Badge variant="success">Active</Badge>
                      </div>
                    </div>
                    <Button variant="outline" className="mt-3" size="sm">
                      <LogOut className="mr-2 h-4 w-4" />
                      Log Out All Sessions
                    </Button>
                  </div>
                </CardContent>
              </Card>
            )}

            {activeTab === "notifications" && (
              <Card className="glass">
                <CardHeader>
                  <CardTitle>Notification Preferences</CardTitle>
                  <CardDescription>Choose what notifications you receive</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <NotificationToggle
                    title="Security Alerts"
                    description="Get notified about potential security threats"
                    defaultChecked={true}
                  />
                  <NotificationToggle
                    title="Breach Reports"
                    description="When new data breaches are detected"
                    defaultChecked={true}
                  />
                  <NotificationToggle
                    title="Weekly Report"
                    description="Weekly security summary and recommendations"
                    defaultChecked={true}
                  />
                  <NotificationToggle
                    title="Product Updates"
                    description="New features and improvements"
                    defaultChecked={false}
                  />
                </CardContent>
              </Card>
            )}

            {activeTab === "privacy" && (
              <Card className="glass">
                <CardHeader>
                  <CardTitle>Privacy Controls</CardTitle>
                  <CardDescription>Manage your data and privacy settings</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <NotificationToggle
                    title="Anonymous Analytics"
                    description="Help us improve by sharing anonymous usage data"
                    defaultChecked={true}
                  />
                  <NotificationToggle
                    title="Personalized Recommendations"
                    description="Receive tailored security recommendations"
                    defaultChecked={true}
                  />
                  <div className="border-t border-white/10 pt-4">
                    <Button variant="outline" onClick={handleExportData}>
                      <Download className="mr-2 h-4 w-4" />
                      Export My Data
                    </Button>
                  </div>
                </CardContent>
              </Card>
            )}

            {activeTab === "danger" && (
              <Card className="glass border-danger/30">
                <CardHeader>
                  <CardTitle className="text-danger">Danger Zone</CardTitle>
                  <CardDescription>Irreversible actions</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="rounded-lg border border-danger/20 bg-danger/5 p-4">
                    <h3 className="mb-2 font-medium">Delete Account</h3>
                    <p className="mb-4 text-sm text-muted-foreground">
                      Permanently delete your account and all associated data. This action cannot be undone.
                    </p>
                    <Button variant="danger" onClick={handleDeleteAccount}>
                      <Trash2 className="mr-2 h-4 w-4" />
                      Delete My Account
                    </Button>
                  </div>
                </CardContent>
              </Card>
            )}
          </div>
        </div>
      </div>
    </DashboardShell>
  );
}

function NotificationToggle({
  title,
  description,
  defaultChecked,
}: {
  title: string;
  description: string;
  defaultChecked: boolean;
}) {
  const [enabled, setEnabled] = useState(defaultChecked);
  return (
    <div className="flex items-center justify-between rounded-lg border border-white/10 p-4">
      <div className="flex-1">
        <p className="text-sm font-medium">{title}</p>
        <p className="text-xs text-muted-foreground">{description}</p>
      </div>
      <button
        onClick={() => setEnabled(!enabled)}
        className={`relative h-6 w-11 rounded-full transition-colors ${
          enabled ? "bg-primary" : "bg-white/10"
        }`}
        aria-label={`Toggle ${title}`}
      >
        <span
          className={`absolute left-0.5 top-0.5 h-5 w-5 rounded-full bg-white transition-transform ${
            enabled ? "translate-x-5" : "translate-x-0"
          }`}
        />
      </button>
    </div>
  );
}