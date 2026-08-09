import Link from "next/link";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import {
  Shield,
  KeyRound,
  MailWarning,
  Link2,
  MessageSquareWarning,
  Bot,
  Siren,
  CheckCircle2,
  Lock,
  Eye,
  FileText,
  Sparkles,
  AlertTriangle,
  ArrowRight,
  Smartphone,
  Globe,
  Search,
  Zap,
} from "lucide-react";
import { Button } from "@/components/ui/button";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 grid-pattern opacity-50" />
        <div className="absolute top-20 left-1/2 -translate-x-1/2 h-[500px] w-[800px] bg-primary/20 blur-[100px] rounded-full" />
        <div className="absolute bottom-20 right-20 h-[300px] w-[300px] bg-success/20 blur-[100px] rounded-full" />

        <div className="relative mx-auto max-w-7xl px-4 pt-32 pb-20 sm:px-6 lg:px-8">
          <div className="text-center">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-4 py-1.5 text-sm text-primary">
              <Sparkles className="h-4 w-4" />
              Made for Nepal · Protect What Matters
            </div>

            <h1 className="mx-auto max-w-4xl text-4xl font-bold tracking-tight sm:text-6xl lg:text-7xl">
              Protect Your Digital Life{" "}
              <span className="text-gradient">Before Attackers Do</span>
            </h1>

            <p className="mx-auto mt-6 max-w-2xl text-lg text-muted-foreground">
              CyberShield Nepal is your AI-powered personal cybersecurity platform.
              Scan passwords, detect phishing, check email breaches, and get
              instant AI-powered protection — all in one place.
            </p>

            <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <Link href="/auth/signup">
                <Button size="lg" className="gap-2 text-base">
                  <Search className="h-5 w-5" />
                  Run Free Security Scan
                </Button>
              </Link>
              <Link href="/dashboard/demo">
                <Button size="lg" variant="outline" className="gap-2 text-base">
                  <Zap className="h-5 w-5" />
                  View Demo
                </Button>
              </Link>
            </div>

            <div className="mt-10 flex items-center justify-center gap-8 text-sm text-muted-foreground">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-success" />
                Free to Start
              </div>
              <div className="flex items-center gap-2">
                <Lock className="h-4 w-4 text-primary" />
                Privacy First
              </div>
              <div className="flex items-center gap-2">
                <Shield className="h-4 w-4 text-success" />
                No Passwords Stored
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Feature Grid */}
      <section id="features" className="border-t border-white/10 py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold sm:text-4xl">
              Complete Digital Protection{" "}
              <span className="text-gradient">in One Platform</span>
            </h2>
            <p className="mt-4 text-lg text-muted-foreground">
              Scan → Analyze → Explain → Fix → Protect. Everything you need for digital safety.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            <FeatureCard
              icon={<KeyRound className="h-6 w-6" />}
              title="Password Security"
              description="Analyze password strength locally, detect weak and reused passwords, and generate unbreakable ones."
              link="/password-checker"
              color="text-primary"
            />
            <FeatureCard
              icon={<MailWarning className="h-6 w-6" />}
              title="Email Breach Detection"
              description="Check if your email has appeared in known data breaches and secure your accounts."
              link="/email-checker"
              color="text-warning"
            />
            <FeatureCard
              icon={<Link2 className="h-6 w-6" />}
              title="Phishing URL Scanner"
              description="Detect dangerous links before you click. Scan for typosquatting, homograph attacks, and malicious sites."
              link="/url-scanner"
              color="text-danger"
            />
            <FeatureCard
              icon={<MessageSquareWarning className="h-6 w-6" />}
              title="Scam Message Analyzer"
              description="Paste suspicious SMS, WhatsApp, or email messages and instantly detect scams targeting Nepali users."
              link="/scam-analyzer"
              color="text-warning"
            />
            <FeatureCard
              icon={<Bot className="h-6 w-6" />}
              title="AI Security Advisor"
              description="Get instant answers to your cybersecurity questions from our AI advisor, trained for Nepal's digital landscape."
              link="/ai-advisor"
              color="text-primary"
            />
            <FeatureCard
              icon={<Siren className="h-6 w-6" />}
              title="Emergency Cyber Assistance"
              description="Immediate help for hacked accounts, financial fraud, and cyber attacks with official Nepal contacts."
              link="/emergency"
              color="text-danger"
            />
          </div>
        </div>
      </section>

      {/* Workflow Section */}
      <section className="border-t border-white/10 py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold sm:text-4xl">
              How <span className="text-gradient">CyberShield Nepal</span> Works
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-8 md:grid-cols-5">
            <WorkflowStep
              step="01"
              title="Scan"
              description="Analyze passwords, URLs, emails, and messages for threats"
              icon={<Search className="h-6 w-6" />}
            />
            <WorkflowStep
              step="02"
              title="Analyze"
              description="AI-powered analysis detects risks and vulnerabilities"
              icon={<Sparkles className="h-6 w-6" />}
            />
            <WorkflowStep
              step="03"
              title="Explain"
              description="Understand threats in simple, actionable language"
              icon={<Eye className="h-6 w-6" />}
            />
            <WorkflowStep
              step="04"
              title="Fix"
              description="Get step-by-step guidance to secure your accounts"
              icon={<Zap className="h-6 w-6" />}
            />
            <WorkflowStep
              step="05"
              title="Protect"
              description="Continuous monitoring and prevention recommendations"
              icon={<Shield className="h-6 w-6" />}
            />
          </div>
        </div>
      </section>

      {/* Trust Section */}
      <section className="border-t border-white/10 py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold sm:text-4xl">
              Built on <span className="text-gradient">Trust & Privacy</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-5">
            <TrustCard
              icon={<Lock className="h-6 w-6" />}
              title="Privacy First"
              description="Your data stays yours. We never share personal information."
            />
            <TrustCard
              icon={<KeyRound className="h-6 w-6" />}
              title="No Passwords Stored"
              description="Password analysis happens locally in your browser. Nothing is transmitted."
            />
            <TrustCard
              icon={<Shield className="h-6 w-6" />}
              title="End-to-End Encrypted"
              description="All data is encrypted in transit and at rest."
            />
            <TrustCard
              icon={<FileText className="h-6 w-6" />}
              title="OWASP Inspired"
              description="Built following industry-best security standards."
            />
            <TrustCard
              icon={<Globe className="h-6 w-6" />}
              title="Made for Nepal"
              description="Tailored for Nepali users, banking, and online services."
            />
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="border-t border-white/10 py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="glass rounded-3xl p-8 sm:p-12 text-center relative overflow-hidden">
            <div className="absolute -top-24 left-1/2 -translate-x-1/2 h-48 w-96 bg-primary/30 blur-[80px] rounded-full" />
            <AlertTriangle className="mx-auto mb-6 h-12 w-12 text-warning" />
            <h2 className="text-3xl font-bold sm:text-4xl">
              Cyber Attacks Are <span className="text-gradient">Increasing in Nepal</span>
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-lg text-muted-foreground">
              Don't wait until it's too late. Take control of your
              digital security today with CyberShield Nepal.
            </p>
            <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <Link href="/auth/signup">
                <Button size="lg" className="gap-2">
                  Get Started Free
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </Link>
              <Link href="/emergency">
                <Button size="lg" variant="danger" className="gap-2">
                  <Siren className="h-5 w-5" />
                  Emergency Help
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}

function FeatureCard({
  icon,
  title,
  description,
  link,
  color,
}: {
  icon: React.ReactNode;
  title: string;
  description: string;
  link: string;
  color: string;
}) {
  return (
    <Link href={link} className="group">
      <div className="glass glass-hover rounded-2xl p-6 h-full">
        <div className={`mb-4 ${color}`}>{icon}</div>
        <h3 className="mb-2 text-lg font-semibold">{title}</h3>
        <p className="text-sm text-muted-foreground">{description}</p>
        <div className="mt-4 flex items-center text-sm font-medium text-primary">
          Try it now
          <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
        </div>
      </div>
    </Link>
  );
}

function WorkflowStep({
  step,
  title,
  description,
  icon,
}: {
  step: string;
  title: string;
  description: string;
  icon: React.ReactNode;
}) {
  return (
    <div className="glass rounded-2xl p-6 text-center">
      <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-primary/20 text-primary">
        {icon}
      </div>
      <div className="mb-2 text-sm font-bold text-primary">Step {step}</div>
      <h3 className="mb-2 font-semibold">{title}</h3>
      <p className="text-sm text-muted-foreground">{description}</p>
    </div>
  );
}

function TrustCard({
  icon,
  title,
  description,
}: {
  icon: React.ReactNode;
  title: string;
  description: string;
}) {
  return (
    <div className="glass rounded-2xl p-6 text-center">
      <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-success/20 text-success">
        {icon}
      </div>
      <h3 className="mb-2 font-semibold">{title}</h3>
      <p className="text-sm text-muted-foreground">{description}</p>
    </div>
  );
}