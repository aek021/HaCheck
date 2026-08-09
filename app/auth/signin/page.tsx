import { SignInForm } from "@/components/auth/signin-form";

export const metadata = {
  title: "Sign In",
  description: "Sign in to your HaCheck account",
};

export default function SignInPage() {
  return <SignInForm />;
}