"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useSession, signOut } from "next-auth/react";
import {
  Shield,
  LayoutDashboard,
  KeyRound,
  Link2,
  MailWarning,
  MessageSquareWarning,
  Bot,
  GraduationCap,
  Smartphone,
  Globe,
  FileText,
  Siren,
  Settings,
  LogOut,
  Menu,
  X,
  ShieldCheck,
  Moon,
  User,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { useState } from "react";

const sidebarLinks = [
  { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { href: "/password-checker", label: "Password Checker", icon: KeyRound },
  { href: "/url-scanner", label: "URL Scanner", icon: Link2 },
  { href: "/email-checker", label: "Email Breach Check", icon: MailWarning },
  { href: "/scam-analyzer", label: "Scam Analyzer", icon: MessageSquareWarning },
  { href: "/ai-advisor", label: "AI Advisor", icon: Bot },
  { href: "/learning", label: "Learning Center", icon: GraduationCap },
  { href: "/device-security", label: "Device Security", icon: Smartphone },
  { href: "/browser-audit", label: "Browser Audit", icon: Globe },
  { href: "/reports", label: "Reports", icon: FileText },
  { href: "/emergency", label: "Emergency", icon: Siren },
  { href: "/settings/profile", label: "Settings", icon: Settings },
];

export function DashboardShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const { data: session } = useSession();
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="min-h-screen bg-background">
      {/* Sidebar */}
      <aside
        className={cn(
          "fixed left-0 top-0 z-40 h-screen w-64 border-r border-white/10 bg-background/95 backdrop-blur-xl transition-transform duration-200 lg:translate-x-0",
          isOpen ? "translate-x-0" : "-translate-x-full"
        )}
      >
        <div className="flex h-full flex-col">
          {/* Logo */}
          <div className="flex h-16 items-center justify-between border-b border-white/10 px-6">
            <Link href="/" className="flex items-center space-x-2">
              <Shield className="h-7 w-7 text-primary" />
              <span className="font-bold">
                CyberShield <span className="text-gradient">Nepal</span>
              </span>
            </Link>
            <button className="lg:hidden" onClick={() => setIsOpen(false)} aria-label="Close sidebar">
              <X className="h-5 w-5" />
            </button>
          </div>

          {/* Navigation */}
          <nav className="flex-1 space-y-1 overflow-y-auto px-3 py-4">
            {sidebarLinks.map((link) => {
              const Icon = link.icon;
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={cn(
                    "flex items-center space-x-3 rounded-lg px-3 py-2 text-sm transition-colors",
                    isActive
                      ? "bg-primary/20 text-primary"
                      : "text-muted-foreground hover:bg-white/5 hover:text-foreground"
                  )}
                  onClick={() => setIsOpen(false)}
                >
                  <Icon className="h-4 w-4" />
                  <span>{link.label}</span>
                </Link>
              );
            })}
          </nav>

          {/* User section */}
          <div className="border-t border-white/10 p-4">
            <div className="mb-3 flex items-center space-x-3">
              <div className="flex h-9 w-9 items-center justify-center rounded-full bg-primary/20">
                <User className="h-4 w-4 text-primary" />
              </div>
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-medium">{session?.user?.name}</p>
                <p className="truncate text-xs text-muted-foreground">{session?.user?.email}</p>
              </div>
            </div>
            <Button
              variant="outline"
              size="sm"
              className="w-full"
              onClick={() => signOut({ callbackUrl: "/" })}
            >
              <LogOut className="mr-2 h-4 w-4" />
              Sign Out
            </Button>
          </div>
        </div>
      </aside>

      {/* Mobile overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 z-30 bg-black/50 backdrop-blur-sm lg:hidden"
          onClick={() => setIsOpen(false)}
        />
      )}

      {/* Main content */}
      <div className="lg:pl-64">
        {/* Top bar */}
        <header className="sticky top-0 z-20 flex h-16 items-center justify-between border-b border-white/10 bg-background/80 px-4 backdrop-blur-xl sm:px-6">
          <div className="flex items-center space-x-4">
            <button className="lg:hidden" onClick={() => setIsOpen(true)} aria-label="Open sidebar">
              <Menu className="h-6 w-6" />
            </button>
            <div className="hidden items-center space-x-2 md:flex">
              <ShieldCheck className="h-5 w-5 text-success" />
              <span className="text-sm text-muted-foreground">Protected by CyberShield Nepal</span>
            </div>
          </div>
          <div className="flex items-center space-x-4">
            <Link href="/emergency">
              <Button variant="danger" size="sm">
                <Siren className="mr-2 h-4 w-4" />
                Emergency
              </Button>
            </Link>
            <Button variant="ghost" size="icon" aria-label="Toggle dark mode">
              <Moon className="h-5 w-5" />
            </Button>
          </div>
        </header>

        {/* Page content */}
        <main className="min-h-[calc(100vh-4rem)] p-4 sm:p-6 lg:p-8">{children}</main>
      </div>
    </div>
  );
}