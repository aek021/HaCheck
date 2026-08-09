"use client";

import { useState, useRef, useEffect } from "react";
import { DashboardShell } from "@/components/dashboard/dashboard-shell";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { toast } from "sonner";
import {
  Bot,
  Send,
  User,
  ShieldCheck,
  AlertTriangle,
  Info,
  Sparkles,
  Copy,
  Check,
  RefreshCcw,
  Lightbulb,
  Lock,
} from "lucide-react";

interface Message {
  role: "user" | "assistant";
  content: string;
  riskLevel?: "LOW" | "MEDIUM" | "HIGH" | "CRITICAL";
}

const SUGGESTED_QUESTIONS = [
  "Is this email a scam?",
  "How do I secure Facebook?",
  "What is MFA?",
  "How do I protect my bank account?",
  "What should I do after a breach?",
  "How to create a strong password?",
];

const AI_RESPONSES: Record<string, string> = {
  "scam": `**Risk Level: HIGH** ⚠️

**Explanation:** If you're asking about a suspicious email or message, it could be a phishing attempt. Scammers often impersonate banks, government agencies, or popular services.

**Immediate Actions:**
1. Do NOT click any links in the message
2. Do NOT reply or provide personal information
3. Check the sender's email address carefully for misspellings
4. If it claims to be from a bank, call them directly using their official number

**Prevention Tips:**
- Enable spam filtering on your email
- Never share OTPs or passwords
- Use a password manager to avoid fake login pages`,
  "facebook": `**Risk Level: MEDIUM** ⚡

**How to Secure Your Facebook Account:**

**Immediate Actions:**
1. Enable Two-Factor Authentication (2FA) in Settings > Security
2. Review active sessions and log out of unknown devices
3. Remove unrecognized apps in Settings > Apps & Websites
4. Set your profile to private
5. Review tagged photos and posts

**Prevention:**
- Use a strong, unique password for Facebook
- Be cautious of friend requests from strangers
- Don't accept unknown login attempts
- Regularly review your security settings`,
  "mfa": `**What is MFA (Multi-Factor Authentication)?**

**Explanation:** MFA adds an extra layer of security beyond just a password. It requires two or more verification methods:
- Something you KNOW (password)
- Something you HAVE (phone, security key)
- Something you ARE (fingerprint, face)

**Why You Need It:**
- Even if your password is stolen, attackers can't access your account
- Prevents unauthorized access from data breaches
- Protects against credential stuffing attacks

**How to Enable It:**
- Go to your account security settings
- Look for "Two-Factor Authentication" or "2FA"
- Choose your preferred method (SMS, authenticator app, or security key)
- Follow the setup instructions`,
  "bank": `**Risk Level: HIGH** ⚠️

**Protecting Your Bank Account:**

**Immediate Actions:**
1. Enable transaction alerts via SMS/email
2. Use your bank's official app for all transactions
3. Set up MFA on your internet banking
4. Never share your PIN, OTP, or card details
5. Use a dedicated device for banking

**Prevention Tips:**
- Check your account statements regularly
- Use a strong, unique password for banking
- Avoid banking on public Wi-Fi
- Log out after each session
- Keep your banking app updated

**Nepal-Specific:**
- Be aware of OTP frauds targeting Nepali bank users
- Report suspicious transactions to your bank immediately
- Contact Nepal Rastra Bank for financial fraud`,
  "breach": `**Risk Level: CRITICAL** 🚨

**Steps to Take After a Data Breach:**

**Immediate Actions:**
1. Change your password on the affected account NOW
2. Enable MFA on all important accounts
3. Check for unauthorized activity in your accounts
4. Review recent login attempts
5. Check if you use the same password elsewhere

**Next Steps:**
- Generate a strong, unique password for each account
- Save passwords securely in a password manager
- Monitor your accounts for suspicious activity
- Consider freezing your credit if financial data was exposed

**Prevention:**
- Use a password manager
- Enable MFA everywhere
- Check your email with our breach checker regularly`,
  "password": `**How to Create a Strong Password:**

**Rules for a Secure Password:**
- Minimum 12 characters (20+ is better)
- Mix of uppercase and lowercase letters
- Include numbers and symbols
- Avoid dictionary words, names, or dates
- No sequential patterns (123, abc, qwerty)
- Never reuse passwords across accounts

**Example:**
Aster!River#Mango92

**Tips:**
- Use a passphrase: "Correct-Horse-Battery-Staple"
- Let a password manager generate and store passwords
- Change passwords immediately if a breach is detected
- Never share your passwords with anyone`,
};

export default function AIAdvisorPage() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const getResponse = (query: string): string => {
    const lower = query.toLowerCase();
    if (lower.includes("scam") || lower.includes("phishing") || lower.includes("email")) {
      return AI_RESPONSES["scam"];
    }
    if (lower.includes("facebook") || lower.includes("social media")) {
      return AI_RESPONSES["facebook"];
    }
    if (lower.includes("mfa") || lower.includes("2fa") || lower.includes("two factor") || lower.includes("authentication")) {
      return AI_RESPONSES["mfa"];
    }
    if (lower.includes("bank") || lower.includes("account") || lower.includes("finance")) {
      return AI_RESPONSES["bank"];
    }
    if (lower.includes("breach") || lower.includes("hack") || lower.includes("compromised") || lower.includes("stolen")) {
      return AI_RESPONSES["breach"];
    }
    if (lower.includes("password") || lower.includes("strong") || lower.includes("secure")) {
      return AI_RESPONSES["password"];
    }
    return `**Here's Some General Cybersecurity Advice:**

**Risk Level: LOW** ✅

**Explanation:** Cybersecurity is about protecting your digital life. Start with these basics:

**Immediate Actions:**
1. Use strong, unique passwords for all accounts
2. Enable MFA (Multi-Factor Authentication) wherever possible
3. Keep your software and devices updated
4. Be cautious of suspicious emails and links
5. Use a password manager to stay organized

**Tips for Nepal:**
- Be aware of OTP scams targeting Nepali users
- Use official banking apps, not links from messages
- Report cyber crimes to Nepal Police Cyber Bureau
- Visit Hello Sarkar for government service complaints

**Want more specific advice? Try asking about:**
- How to spot a scam email
- Securing your Facebook account
- What is MFA and how to enable it
- Protecting your bank account online
- What to do after a data breach`;
  };

  const handleSend = async () => {
    if (!input.trim()) return;

    const userMessage: Message = { role: "user", content: input };
    setMessages((prev) => [...prev, userMessage]);
    setInput("");
    setIsLoading(true);

    // Simulate AI response delay
    setTimeout(() => {
      const response = getResponse(input);
      const hasHighRisk = input.toLowerCase().includes("scam") || 
                         input.toLowerCase().includes("breach") ||
                         input.toLowerCase().includes("hack") ||
                         input.toLowerCase().includes("stolen");
      
      const assistantMessage: Message = {
        role: "assistant",
        content: response,
        riskLevel: hasHighRisk ? "HIGH" : "LOW",
      };
      setMessages((prev) => [...prev, assistantMessage]);
      setIsLoading(false);
    }, 1500);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const handleCopy = (content: string, index: number) => {
    navigator.clipboard.writeText(content);
    setCopiedIndex(index);
    setTimeout(() => setCopiedIndex(null), 2000);
    toast.success("Copied to clipboard");
  };

  const handleQuestionClick = (question: string) => {
    setInput(question);
  };

  return (
    <DashboardShell>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold">AI Security Advisor</h1>
          <p className="text-muted-foreground">
            Get instant answers to your cybersecurity questions
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          {/* Chat area */}
          <div className="lg:col-span-2 space-y-6">
            <Card className="glass">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Bot className="h-5 w-5 text-primary" />
                  CyberShield AI Assistant
                </CardTitle>
                <CardDescription>
                  Ask me anything about cybersecurity, online safety, or digital protection
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="mb-4 h-[400px] space-y-4 overflow-y-auto rounded-lg border border-white/10 bg-white/5 p-4">
                  {messages.length === 0 && (
                    <div className="flex h-full flex-col items-center justify-center text-center">
                      <Bot className="mb-4 h-16 w-16 text-primary/40" />
                      <h3 className="mb-2 text-lg font-medium">How can I help you?</h3>
                      <p className="max-w-md text-sm text-muted-foreground">
                        Ask me about scam detection, account security, password safety, or any cybersecurity concern.
                      </p>
                    </div>
                  )}

                  {messages.map((msg, idx) => (
                    <div key={idx} className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}>
                      <div className={`max-w-[80%] rounded-2xl p-4 ${
                        msg.role === "user"
                          ? "bg-primary text-primary-foreground"
                          : "glass"
                      }`}>
                        <div className="mb-2 flex items-center gap-2">
                          {msg.role === "user" ? (
                            <User className="h-4 w-4" />
                          ) : (
                            <Bot className="h-4 w-4 text-primary" />
                          )}
                          <span className="text-xs font-medium">
                            {msg.role === "user" ? "You" : "AI Advisor"}
                          </span>
                          {msg.riskLevel && msg.riskLevel !== "LOW" && (
                            <Badge variant={msg.riskLevel === "HIGH" ? "danger" : "warning"} className="text-[10px]">
                              {msg.riskLevel === "HIGH" ? "High Risk" : "Medium Risk"}
                            </Badge>
                          )}
                        </div>
                        <div className="prose prose-sm prose-invert max-w-none">
                          {msg.content.split("\n").map((line, i) => (
                            <p key={i} className="mb-1 last:mb-0">
                              {line.startsWith("**") && line.endsWith("**") ? (
                                <strong>{line.replace(/\*\*/g, "")}</strong>
                              ) : line.startsWith("- ") ? (
                                <span className="block pl-2">• {line.slice(2)}</span>
                              ) : (
                                line
                              )}
                            </p>
                          ))}
                        </div>
                        {msg.role === "assistant" && (
                          <button
                            onClick={() => handleCopy(msg.content, idx)}
                            className="mt-2 flex items-center gap-1 text-xs text-muted-foreground hover:text-foreground"
                          >
                            {copiedIndex === idx ? (
                              <Check className="h-3 w-3 text-success" />
                            ) : (
                              <Copy className="h-3 w-3" />
                            )}
                            {copiedIndex === idx ? "Copied" : "Copy"}
                          </button>
                        )}
                      </div>
                    </div>
                  ))}

                  {isLoading && (
                    <div className="flex justify-start">
                      <div className="glass max-w-[80%] rounded-2xl p-4">
                        <div className="flex items-center gap-2">
                          <Bot className="h-4 w-4 text-primary" />
                          <span className="text-xs font-medium">AI Advisor</span>
                        </div>
                        <div className="mt-2 flex items-center gap-2 text-sm text-muted-foreground">
                          <RefreshCcw className="h-4 w-4 animate-spin" />
                          Analyzing your question...
                        </div>
                      </div>
                    </div>
                  )}
                  <div ref={messagesEndRef} />
                </div>

                <div className="flex items-center gap-2">
                  <Input
                    placeholder="Ask a cybersecurity question..."
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    onKeyDown={handleKeyDown}
                    className="flex-1"
                  />
                  <Button onClick={handleSend} disabled={!input.trim() || isLoading}>
                    <Send className="h-4 w-4" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            <Card className="glass">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Lightbulb className="h-5 w-5 text-warning" />
                  Suggested Questions
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                {SUGGESTED_QUESTIONS.map((question, idx) => (
                  <button
                    key={idx}
                    onClick={() => handleQuestionClick(question)}
                    className="w-full rounded-lg border border-white/10 px-3 py-2 text-left text-sm transition-all hover:border-primary/50 hover:bg-primary/10"
                  >
                    <span className="text-primary">Q: </span>
                    {question}
                  </button>
                ))}
              </CardContent>
            </Card>

            <Card className="glass">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Lock className="h-5 w-5 text-success" />
                  Privacy Notice
                </CardTitle>
              </CardHeader>
              <CardContent className="text-sm text-muted-foreground">
                <p className="flex items-start gap-2">
                  <Info className="mt-0.5 h-4 w-4 shrink-0" />
                  Your conversations are private. We do not store chat history. This AI advisor is dedicated only to cybersecurity topics.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </DashboardShell>
  );
}