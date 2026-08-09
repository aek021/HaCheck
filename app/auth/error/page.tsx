"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Suspense } from "react";
import { AuthShell } from "@/components/auth/auth-shell";
import { Button } from "@/components/ui/button";
import { AlertTriangle } from "lucide-react";

function AuthErrorContent() {
  const searchParams = useSearchParams();
  const error = searchParams.get("error");

  const errorMessages: Record<string, string> = {
    Configuration: "There is a problem with the server configuration. Please contact support.",
    AccessDenied: "You do not have permission to access this resource.",
    Verification: "The verification link is invalid or has expired.",
    Default: "There was an error during authentication. Please try again.",
    CredentialsSignin: "Invalid email or password. Please try again.",
    OAuthSignin: "There was an error with the Google sign-in. Please try again.",
    OAuthCallback: "There was an error with the Google callback. Please try again.",
    OAuthCreateAccount: "There was an error creating your account with Google.",
    EmailCreateAccount: "There was an error creating your account.",
    Callback: "There was an error with the authentication callback.",
    OAuthAccountNotLinked: "This email is already linked to another account. Please sign in with your password.",
    EmailSignin: "The email sign-in link is invalid or has expired.",
    SessionRequired: "Please sign in to access this page.",
  };

  const message = error ? errorMessages[error] || errorMessages.Default : errorMessages.Default;

  return (
    <AuthShell title="Authentication Error" subtitle="Something went wrong">
      <div className="text-center">
        <AlertTriangle className="mx-auto mb-4 h-12 w-12 text-danger" />
        <p className="mb-6 text-sm text-muted-foreground">{message}</p>
        <Link href="/auth/signin">
          <Button className="w-full">Back to Sign In</Button>
        </Link>
      </div>
    </AuthShell>
  );
}

export default function AuthErrorPage() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <AuthErrorContent />
    </Suspense>
  );
}