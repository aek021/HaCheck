"use client";

import Link from "next/link";
import { AuthShell } from "@/components/auth/auth-shell";
import { Button } from "@/components/ui/button";
import { AlertTriangle } from "lucide-react";

export default function AuthErrorPage() {
  return (
    <AuthShell title="Authentication Error" subtitle="Something went wrong">
      <div className="text-center">
        <AlertTriangle className="mx-auto mb-4 h-12 w-12 text-danger" />
        <p className="mb-6 text-sm text-muted-foreground">
          There was an error during authentication. Please try again.
        </p>
        <Link href="/auth/signin">
          <Button className="w-full">Back to Sign In</Button>
        </Link>
      </div>
    </AuthShell>
  );
}