"use client";

import { useState } from "react";
import { DashboardShell } from "@/components/dashboard/dashboard-shell";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Button } from "@/components/ui/button";
import {
  GraduationCap,
  BookOpen,
  ShieldCheck,
  AlertTriangle,
  Smartphone,
  Wifi,
  CreditCard,
  Share2,
  KeyRound,
  Monitor,
  MapPin,
  Gift,
  Phone,
  QrCode,
  Trophy,
  Award,
  Lock,
} from "lucide-react";

interface Course {
  id: string;
  title: string;
  description: string;
  icon: React.ReactNode;
  level: "Beginner" | "Aware" | "Protected" | "Cyber Smart";
  progress: number;
  color: string;
}

const courses: Course[] = [
  {
    id: "phishing",
    title: "Phishing Awareness",
    description: "Learn to spot and avoid phishing emails, SMS, and websites",
    icon: <AlertTriangle className="h-6 w-6" />,
    level: "Beginner",
    progress: 75,
    color: "text-danger",
  },
  {
    id: "otp",
    title: "OTP Fraud Prevention",
    description: "Don't become a victim of OTP scams targeting Nepali users",
    icon: <Phone className="h-6 w-6" />,
    level: "Beginner",
    progress: 50,
    color: "text-warning",
  },
  {
    id: "qr",
    title: "QR Code Scams",
    description: "Stay safe from malicious QR codes at parking, payments, and more",
    icon: <QrCode className="h-6 w-6" />,
    level: "Aware",
    progress: 25,
    color: "text-primary",
  },
  {
    id: "sim",
    title: "SIM Swapping Protection",
    description: "Protect your phone number from being hijacked",
    icon: <Smartphone className="h-6 w-6" />,
    level: "Aware",
    progress: 0,
    color: "text-danger",
  },
  {
    id: "wifi",
    title: "Public Wi-Fi Safety",
    description: "Stay safe on public Wi-Fi networks",
    icon: <Wifi className="h-6 w-6" />,
    level: "Aware",
    progress: 0,
    color: "text-warning",
  },
  {
    id: "banking",
    title: "Banking Security",
    description: "Protect your bank accounts and transactions",
    icon: <CreditCard className="h-6 w-6" />,
    level: "Protected",
    progress: 0,
    color: "text-success",
  },
  {
    id: "social",
    title: "Social Media Safety",
    description: "Secure your Facebook, Instagram, and other accounts",
    icon: <Share2 className="h-6 w-6" />,
    level: "Protected",
    progress: 0,
    color: "text-primary",
  },
  {
    id: "passwords",
    title: "Password Managers",
    description: "Use password managers to keep your credentials safe",
    icon: <KeyRound className="h-6 w-6" />,
    level: "Cyber Smart",
    progress: 0,
    color: "text-success",
  },
  {
    id: "device",
    title: "Device Security",
    description: "Secure your computer and mobile devices",
    icon: <Monitor className="h-6 w-6" />,
    level: "Cyber Smart",
    progress: 0,
    color: "text-primary",
  },
];

const levels = [
  { name: "Beginner", icon: <BookOpen className="h-5 w-5" />, color: "text-primary", description: "Start your security journey" },
  { name: "Aware", icon: <ShieldCheck className="h-5 w-5" />, color: "text-success", description: "Know the threats" },
  { name: "Protected", icon: <Lock className="h-5 w-5" />, color: "text-success", description: "Protected from common attacks" },
  { name: "Cyber Smart", icon: <Trophy className="h-5 w-5" />, color: "text-warning", description: "Advanced security knowledge" },
];

export default function LearningPage() {
  const [selectedLevel, setSelectedLevel] = useState<string>("All");

  const filteredCourses = selectedLevel === "All"
    ? courses
    : courses.filter(c => c.level === selectedLevel);

  return (
    <DashboardShell>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold">Learning Center</h1>
          <p className="text-muted-foreground">
            Master cybersecurity skills with our educational courses
          </p>
        </div>

        {/* Levels */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {levels.map((level) => (
            <Card
              key={level.name}
              className={`glass cursor-pointer transition-all hover:border-primary/50 ${
                selectedLevel === level.name ? "border-primary/50 bg-primary/5" : ""
              }`}
              onClick={() => setSelectedLevel(selectedLevel === level.name ? "All" : level.name)}
            >
              <CardContent className="p-4">
                <div className={`mb-2 ${level.color}`}>{level.icon}</div>
                <h3 className="font-semibold">{level.name}</h3>
                <p className="text-xs text-muted-foreground">{level.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Course grid */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filteredCourses.map((course) => (
            <Card key={course.id} className="glass transition-all hover:border-primary/50">
              <CardContent className="p-5">
                <div className="mb-3 flex items-center justify-between">
                  <div className={`rounded-lg bg-white/5 p-2 ${course.color}`}>{course.icon}</div>
                  <Badge variant="secondary">{course.level}</Badge>
                </div>
                <h3 className="mb-1 font-semibold">{course.title}</h3>
                <p className="mb-4 text-sm text-muted-foreground">{course.description}</p>
                <div className="mb-2 flex items-center justify-between text-xs">
                  <span className="text-muted-foreground">Progress</span>
                  <span className="font-medium">{course.progress}%</span>
                </div>
                <Progress value={course.progress} />
                <Button className="mt-3 w-full" variant={course.progress > 0 ? "default" : "outline"} disabled={false}>
                  {course.progress > 0 ? "Continue Learning" : "Start Course"}
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Badges */}
        <Card className="glass">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Award className="h-5 w-5 text-warning" />
              Your Security Badges
            </CardTitle>
            <CardDescription>Earn badges as you progress through courses</CardDescription>
          </CardHeader>
          <CardContent className="flex flex-wrap gap-4">
            {["First Step", "Phishing Pro", "Password Master", "Secure Citizen"].map((badge, i) => (
              <div
                key={badge}
                className="flex items-center gap-2 rounded-lg border border-white/10 bg-white/5 px-4 py-2"
              >
                <Trophy className={`h-4 w-4 ${i < 2 ? "text-warning" : "text-muted-foreground"}`} />
                <span className={`text-sm font-medium ${i < 2 ? "" : "text-muted-foreground"}`}>
                  {badge}
                </span>
                {i < 2 && <Badge variant="success">Earned</Badge>}
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </DashboardShell>
  );
}