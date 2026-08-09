import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { prisma } from "@/lib/prisma";
import { z } from "zod";

const registerSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Invalid email address"),
  password: z
    .string()
    .min(12, "Password must be at least 12 characters")
    .regex(/[A-Z]/, "Password must include an uppercase letter")
    .regex(/[a-z]/, "Password must include a lowercase letter")
    .regex(/[0-9]/, "Password must include a number")
    .regex(/[^A-Za-z0-9]/, "Password must include a symbol"),
});

// Rate limiting: simple in-memory implementation
const rateLimit = new Map<string, { count: number; timestamp: number }>();
const RATE_LIMIT_MAX = 5;
const RATE_LIMIT_WINDOW = 15 * 60 * 1000; // 15 minutes

export async function POST(request: Request) {
  try {
    // Get client IP for rate limiting
    const ip = request.headers.get("x-forwarded-for")?.split(",")[0] || "unknown";
    const now = Date.now();

    // Rate limiting
    const rateData = rateLimit.get(ip);
    if (rateData) {
      if (now - rateData.timestamp > RATE_LIMIT_WINDOW) {
        rateLimit.set(ip, { count: 1, timestamp: now });
      } else if (rateData.count >= RATE_LIMIT_MAX) {
        return NextResponse.json(
          { error: "Too many registration attempts. Please try again later." },
          { status: 429 }
        );
      } else {
        rateData.count++;
        rateLimit.set(ip, rateData);
      }
    } else {
      rateLimit.set(ip, { count: 1, timestamp: now });
    }

    const body = await request.json();

    // Validate input
    const result = registerSchema.safeParse(body);
    if (!result.success) {
      return NextResponse.json(
        { error: result.error.errors[0].message },
        { status: 400 }
      );
    }

    const { name, email, password } = result.data;

    // Check if user already exists
    const existingUser = await prisma.user.findUnique({
      where: { email: email.toLowerCase() },
    });

    if (existingUser) {
      return NextResponse.json(
        { error: "An account with this email already exists" },
        { status: 409 }
      );
    }

    // Hash password with bcrypt
    const hashedPassword = await bcrypt.hash(password, 12);

    // Create user
    const user = await prisma.user.create({
      data: {
        name,
        email: email.toLowerCase(),
        password: hashedPassword,
      },
      select: {
        id: true,
        name: true,
        email: true,
        role: true,
      },
    });

    // Create initial security score record
    await prisma.securityScore.create({
      data: {
        userId: user.id,
        score: 50,
        weakPasswords: 0,
        reusedPasswords: 0,
        breachedAccounts: 0,
        suspiciousUrls: 0,
        mfaEnabled: false,
        devicesAtRisk: 0,
        improvementRoadmap: JSON.stringify([]),
      },
    });

    // Create welcome notification
    await prisma.notification.create({
      data: {
        userId: user.id,
        title: "Welcome to CyberShield Nepal!",
        message: "Your digital safety journey starts here. Complete your first security scan to get your base score.",
      },
    });

    // Log activity
    await prisma.activityLog.create({
      data: {
        userId: user.id,
        type: "PROFILE_UPDATED",
        description: "Account created",
        metadata: JSON.stringify({ event: "registration" }),
      },
    });

    return NextResponse.json(
      { message: "Account created successfully", user },
      { status: 201 }
    );
  } catch (error) {
    console.error("Registration error:", error);
    return NextResponse.json(
      { error: "An error occurred during registration" },
      { status: 500 }
    );
  }
}