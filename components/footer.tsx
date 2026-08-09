import { Shield, Mail, Phone, MapPin, Facebook, Twitter, Linkedin } from "lucide-react";
import Link from "next/link";

export function Footer() {
  const year = new Date().getFullYear();

  const quickLinks = [
    { href: "/learning", label: "Learning Center" },
    { href: "/password-checker", label: "Password Checker" },
    { href: "/url-scanner", label: "URL Scanner" },
    { href: "/email-checker", label: "Email Breach Check" },
    { href: "/scam-analyzer", label: "Scam Analyzer" },
    { href: "/ai-advisor", label: "AI Advisor" },
    { href: "/reports", label: "Security Reports" },
    { href: "/emergency", label: "Emergency Help" },
    { href: "/contact-expert", label: "Contact Expert" },
    { href: "/device-security", label: "Device Security" },
    { href: "/browser-audit", label: "Browser Audit" },
    { href: "/settings", label: "Settings" },
  ];

  const resourceLinks = [
    { href: "/emergency/recovery-guide", label: "Recovery Guide" },
    { href: "/learning", label: "Security Guides" },
    { href: "/browser-audit", label: "Browser Tips" },
    { href: "/device-security", label: "Device Tips" },
  ];

  const contactInfo = [
    { icon: <Mail className="h-4 w-4" />, label: "support@hacheck.com", href: "mailto:support@hacheck.com" },
    { icon: <Phone className="h-4 w-4" />, label: "+977 1-XXXXXXX", href: "tel:+9771XXXXXXX" },
    { icon: <MapPin className="h-4 w-4" />, label: "Kathmandu, Nepal", href: "#" },
  ];

  const socialLinks = [
    { icon: <Facebook className="h-4 w-4" />, href: "#", label: "Facebook" },
    { icon: <Twitter className="h-4 w-4" />, href: "#", label: "Twitter" },
    { icon: <Linkedin className="h-4 w-4" />, href: "#", label: "LinkedIn" },
  ];

  return (
    <footer className="border-t border-white/10 bg-background/95">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div>
            <Link href="/" className="mb-4 flex items-center space-x-2">
              <Shield className="h-6 w-6 text-primary" />
              <span className="text-lg font-bold">
                Ha<span className="text-gradient">Check</span>
              </span>
            </Link>
            <p className="text-sm text-muted-foreground">
              Your AI-powered personal cybersecurity platform for Nepal.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="mb-3 text-sm font-semibold uppercase tracking-wider text-foreground">Quick Links</h3>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-sm text-muted-foreground hover:text-primary transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h3 className="mb-3 text-sm font-semibold uppercase tracking-wider text-foreground">Resources</h3>
            <ul className="space-y-2">
              {resourceLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-sm text-muted-foreground hover:text-primary transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="mb-3 text-sm font-semibold uppercase tracking-wider text-foreground">Contact</h3>
            <ul className="space-y-2">
              {contactInfo.map((item) => (
                <li key={item.label}>
                  <a href={item.href} className="flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors">
                    {item.icon}
                    <span>{item.label}</span>
                  </a>
                </li>
              ))}
            </ul>
            <div className="mt-4 flex space-x-3">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  aria-label={social.label}
                  className="flex h-8 w-8 items-center justify-center rounded-full bg-white/5 text-muted-foreground hover:bg-primary/10 hover:text-primary transition-colors"
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-8 border-t border-white/10 pt-6">
          <p className="text-center text-xs text-muted-foreground">
            © {year} HaCheck. All rights reserved. Financial literacy is not our core focus - cybersecurity is.
          </p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;