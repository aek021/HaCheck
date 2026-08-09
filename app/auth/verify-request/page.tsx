"use client";

import Link from "next/link";
import { AuthShell } from "@/components/auth/auth-shell";
import { Button } from "@/components/ui/button";
import { MailCheck } from "lucide-react";

export default function VerifyRequestPage() {
  return (
    <AuthShell title="Check Your Email" subtitle="Verify your email address">
      <div className="text-center">
        <MailCheck className="mx-auto mb-4 h-12 w-12 text-success" />
        <p className="mb-6 text-sm text-muted-foreground">
          A verification link has been sent to your email address.
          Please check your inbox and click the link to verify your account.
        </p>
        <Link href="/auth/signin">
          <Button className="w-full">Back to Sign In</Button>
        </Link>
      </div>
    </AuthShell>
  );
}