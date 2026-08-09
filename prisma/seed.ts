import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

async function main() {
  console.log("🌱 Seeding database...");

  // Create admin user
  const adminPassword = await bcrypt.hash("Admin@CyberShield2026", 12);
  const admin = await prisma.user.upsert({
    where: { email: "admin@cybershieldnepal.com" },
    update: {},
    create: {
      name: "Admin",
      email: "admin@cybershieldnepal.com",
      password: adminPassword,
      role: "ADMIN",
      mfaEnabled: true,
    },
  });

  // Create demo user
  const userPassword = await bcrypt.hash("Demo@User2026", 12);
  const demoUser = await prisma.user.upsert({
    where: { email: "demo@cybershieldnepal.com" },
    update: {},
    create: {
      name: "Demo User",
      email: "demo@cybershieldnepal.com",
      password: userPassword,
      role: "USER",
      mfaEnabled: true,
    },
  });

  // Create security scores
  await prisma.securityScore.createMany({
    data: [
      {
        userId: demoUser.id,
        score: 52,
        weakPasswords: 4,
        reusedPasswords: 3,
        breachedAccounts: 2,
        suspiciousUrls: 1,
        mfaEnabled: false,
        devicesAtRisk: 2,
        improvementRoadmap: JSON.stringify(["Enable MFA", "Change weak passwords"]),
        createdAt: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000),
      },
      {
        userId: demoUser.id,
        score: 58,
        weakPasswords: 3,
        reusedPasswords: 2,
        breachedAccounts: 2,
        suspiciousUrls: 1,
        mfaEnabled: false,
        devicesAtRisk: 1,
        improvementRoadmap: JSON.stringify(["Enable MFA", "Change weak passwords"]),
        createdAt: new Date(Date.now() - 20 * 24 * 60 * 60 * 1000),
      },
      {
        userId: demoUser.id,
        score: 64,
        weakPasswords: 3,
        reusedPasswords: 2,
        breachedAccounts: 1,
        suspiciousUrls: 1,
        mfaEnabled: true,
        devicesAtRisk: 1,
        improvementRoadmap: JSON.stringify(["Change weak passwords"]),
        createdAt: new Date(Date.now() - 10 * 24 * 60 * 60 * 1000),
      },
      {
        userId: demoUser.id,
        score: 72,
        weakPasswords: 3,
        reusedPasswords: 2,
        breachedAccounts: 1,
        suspiciousUrls: 1,
        mfaEnabled: true,
        devicesAtRisk: 1,
        improvementRoadmap: JSON.stringify(["Change weak passwords"]),
        createdAt: new Date(),
      },
    ],
  });

  // Create activity logs
  await prisma.activityLog.createMany({
    data: [
      {
        userId: demoUser.id,
        type: "PASSWORD_ANALYZED",
        description: "Analyzed password strength",
        createdAt: new Date(Date.now() - 5 * 60 * 1000),
      },
      {
        userId: demoUser.id,
        type: "URL_SCANNED",
        description: "Phishing URL detected",
        createdAt: new Date(Date.now() - 2 * 60 * 60 * 1000),
      },
      {
        userId: demoUser.id,
        type: "EMAIL_CHECKED",
        description: "Email breach check completed",
        createdAt: new Date(Date.now() - 5 * 60 * 60 * 1000),
      },
      {
        userId: demoUser.id,
        type: "MFA_ENABLED",
        description: "Enabled MFA on Gmail",
        createdAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000),
      },
      {
        userId: demoUser.id,
        type: "REPORT_DOWNLOADED",
        description: "Downloaded security report",
        createdAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000),
      },
    ],
  });

  // Create notifications
  await prisma.notification.createMany({
    data: [
      {
        userId: demoUser.id,
        title: "Welcome to CyberShield Nepal!",
        message: "Your digital safety journey starts here.",
      },
      {
        userId: demoUser.id,
        title: "Security Score Updated",
        message: "Your security score improved to 72. Great progress!",
      },
      {
        userId: demoUser.id,
        title: "Breach Alert",
        message: "Your email was found in a data breach. Take action now.",
      },
    ],
  });

  // Create devices
  await prisma.device.createMany({
    data: [
      {
        userId: demoUser.id,
        name: "Windows PC",
        type: "WINDOWS",
        completionPercent: 83,
        securityItems: JSON.stringify([
          { name: "BitLocker", enabled: true },
          { name: "Windows Update", enabled: true },
          { name: "Firewall", enabled: true },
          { name: "Antivirus", enabled: true },
          { name: "Secure Boot", enabled: true },
          { name: "Screen Lock", enabled: false },
        ]),
      },
      {
        userId: demoUser.id,
        name: "Android Phone",
        type: "ANDROID",
        completionPercent: 67,
        securityItems: JSON.stringify([
          { name: "Play Protect", enabled: true },
          { name: "Encryption", enabled: true },
          { name: "App Permissions", enabled: false },
          { name: "Unknown Sources", enabled: true },
          { name: "Screen Lock", enabled: true },
          { name: "Backup Enabled", enabled: false },
        ]),
      },
    ],
  });

  // Create learning progress
  await prisma.learningProgress.createMany({
    data: [
      {
        userId: demoUser.id,
        category: "Phishing",
        level: 2,
        quizzesPassed: 3,
        badges: JSON.stringify(["First Step", "Phishing Pro"]),
        progressPercent: 75,
      },
      {
        userId: demoUser.id,
        category: "OTP Fraud",
        level: 1,
        quizzesPassed: 2,
        badges: JSON.stringify(["First Step"]),
        progressPercent: 50,
      },
    ],
  });

  // Create expert request
  await prisma.expertRequest.create({
    data: {
      userId: demoUser.id,
      fullName: "Demo User",
      email: "demo@cybershieldnepal.com",
      phone: "+977 98XXXXXXXX",
      incidentType: "PHISHING",
      description: "Received a suspicious email claiming to be from my bank asking for OTP.",
      preferredContact: "email",
      riskLevel: "HIGH",
      status: "PENDING",
    },
  });

  console.log("✅ Seed data created successfully!");
  console.log("👤 Admin: admin@cybershieldnepal.com / Admin@CyberShield2026");
  console.log("👤 Demo: demo@cybershieldnepal.com / Demo@User2026");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });