import Link from "next/link";
import { Shield, Mail, Phone, MapPin, Facebook, Twitter, Linkedin } from "lucide-react";

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-background/80 backdrop-blur-xl">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-4">
          <div className="space-y-4">
            <Link href="/" className="flex items-center space-x-2">
              <Shield className="h-6 w-6 text-primary" />
              <span className="text-lg font-bold">
                CyberShield <span className="text-gradient">Nepal</span>
              </span>
            </Link>
            <p className="text-sm text-muted-foreground">
              AI-Powered Personal Cybersecurity & Digital Safety Platform for Nepal.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-muted-foreground hover:text-primary" aria-label="Facebook">
                <Facebook className="h-5 w-5" />
              </a>
              <a href="#" className="text-muted-foreground hover:text-primary" aria-label="Twitter">
                <Twitter className="h-5 w-5" />
              </a>
              <a href="#" className="text-muted-foreground hover:text-primary" aria-label="LinkedIn">
                <Linkedin className="h-5 w-5" />
              </a>
            </div>
          </div>

          <div>
            <h3 className="mb-4 text-sm font-semibold text-foreground">Product</h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><Link href="/password-checker" className="hover:text-primary">Password Analyzer</Link></li>
              <li><Link href="/email-checker" className="hover:text-primary">Email Breach Checker</Link></li>
              <li><Link href="/url-scanner" className="hover:text-primary">URL Scanner</Link></li>
              <li><Link href="/scam-analyzer" className="hover:text-primary">Scam Analyzer</Link></li>
              <li><Link href="/ai-advisor" className="hover:text-primary">AI Advisor</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="mb-4 text-sm font-semibold text-foreground">Resources</h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><Link href="/learning" className="hover:text-primary">Learning Center</Link></li>
              <li><Link href="/emergency" className="hover:text-primary">Emergency Help</Link></li>
              <li><Link href="/privacy" className="hover:text-primary">Privacy Policy</Link></li>
              <li><Link href="/terms" className="hover:text-primary">Terms of Use</Link></li>
              <li><Link href="/contact" className="hover:text-primary">Contact</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="mb-4 text-sm font-semibold text-foreground">Official Resources</h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>
                <a href="https://hellosarkar.gov.np" target="_blank" rel="noopener noreferrer" className="hover:text-primary">
                  Hello Sarkar
                </a>
              </li>
              <li>
                <a href="https://cyberbureau.nepalpolice.gov.np" target="_blank" rel="noopener noreferrer" className="hover:text-primary">
                  Nepal Police Cyber Bureau
                </a>
              </li>
              <li className="flex items-center space-x-2 pt-2">
                <Mail className="h-4 w-4" />
                <span>support@cybershieldnepal.com</span>
              </li>
              <li className="flex items-center space-x-2">
                <Phone className="h-4 w-4" />
                <span>+977-1-4412780</span>
              </li>
              <li className="flex items-center space-x-2">
                <MapPin className="h-4 w-4" />
                <span>Kathmandu, Nepal</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-8 border-t border-white/10 pt-8">
          <p className="text-center text-xs text-muted-foreground">
            © {new Date().getFullYear()} CyberShield Nepal. All rights reserved. Financial literacy is not our core focus - cybersecurity is.
          </p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;