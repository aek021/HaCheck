import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

async function main() {
  console.log("🌱 Seeding database...");

  // Create admin user
  const adminPassword = await bcrypt.hash("Admin@CyberShield2026", 12);
  const admin = await prisma.user.upsert({
    where: { email: "admin@cybershieldnepal.com" },
    update: {
      password: adminPassword,
      role: "ADMIN",
      isActive: true,
    },
    create: {
      name: "Admin",
      email: "admin@cybershieldnepal.com",
      password: adminPassword,
      role: "ADMIN",
      mfaEnabled: true,
      isActive: true,
    },
  });
  console.log("✅ Admin user ready:", admin.email);

  // Create demo user
  const userPassword = await bcrypt.hash("Demo@User2026", 12);
  const demoUser = await prisma.user.upsert({
    where: { email: "demo@cybershieldnepal.com" },
    update: {
      password: userPassword,
      role: "USER",
      isActive: true,
    },
    create: {
      name: "Demo User",
      email: "demo@cybershieldnepal.com",
      password: userPassword,
      role: "USER",
      mfaEnabled: true,
      isActive: true,
    },
  });
  console.log("✅ Demo user ready:", demoUser.email);

  // Create security scores (only if none exist for demo user)
  const existingScores = await prisma.securityScore.count({
    where: { userId: demoUser.id },
  });

  if (existingScores === 0) {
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
    console.log("✅ Security scores created");
  }

  // Create activity logs (only if none exist)
  const existingLogs = await prisma.activityLog.count({
    where: { userId: demoUser.id },
  });

  if (existingLogs === 0) {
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
    console.log("✅ Activity logs created");
  }

  // Create notifications (only if none exist)
  const existingNotifications = await prisma.notification.count({
    where: { userId: demoUser.id },
  });

  if (existingNotifications === 0) {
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
    console.log("✅ Notifications created");
  }

  // Create devices (only if none exist)
  const existingDevices = await prisma.device.count({
    where: { userId: demoUser.id },
  });

  if (existingDevices === 0) {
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
    console.log("✅ Devices created");
  }

  // Create learning progress (only if none exist)
  const existingLearning = await prisma.learningProgress.count({
    where: { userId: demoUser.id },
  });

  if (existingLearning === 0) {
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
    console.log("✅ Learning progress created");
  }

  // Create expert request (only if none exist)
  const existingRequests = await prisma.expertRequest.count({
    where: { userId: demoUser.id },
  });

  if (existingRequests === 0) {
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
    console.log("✅ Expert request created");
  }

  console.log("✅ Seed data created successfully!");
  console.log("👤 Admin: admin@cybershieldnepal.com / Admin@CyberShield2026");
  console.log("👤 Demo: demo@cybershieldnepal.com / Demo@User2026");
}

main()
  .catch((e) => {
    console.error("❌ Seed error:", e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });