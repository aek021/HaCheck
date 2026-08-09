// HaCheck - Core Security Analysis Utilities

export interface PasswordAnalysis {
  score: number;
  strength: "WEAK" | "MEDIUM" | "STRONG";
  length: number;
  entropy: number;
  hasUpperCase: boolean;
  hasLowerCase: boolean;
  hasNumbers: boolean;
  hasSymbols: boolean;
  hasDictionary: boolean;
  hasSequential: boolean;
  hasRepeated: boolean;
  crackTime: string;
  suggestions: string[];
  explanation: string;
}

const COMMON_PASSWORDS = new Set([
  "password", "123456", "12345678", "qwerty", "abc123",
  "admin", "letmein", "welcome", "monkey", "123456789",
  "password1", "iloveyou", "sunshine", "princess", "football",
  "nepal", "kathmandu", "pokhara", "nepal123", "kathmandu123"
]);

const COMMON_WORDS = [
  "nepal", "kathmandu", "pokhara", "bank", "money", "name",
  "password", "admin", "user", "login", "welcome", "hello",
  "love", "sun", "star", "king", "queen", "angel", "devil",
  "himalaya", "everest", "gorkha", "dear"
];

export function analyzePassword(password: string): PasswordAnalysis {
  const length = password.length;
  const hasUpperCase = /[A-Z]/.test(password);
  const hasLowerCase = /[a-z]/.test(password);
  const hasNumbers = /[0-9]/.test(password);
  const hasSymbols = /[^A-Za-z0-9]/.test(password);

  // Entropy calculation (Shannon entropy)
  const chars = password.split("");
  const uniqueChars = new Set(chars);
  const entropy = chars.length * Math.log2(Math.max(uniqueChars.size, 2));

  // Check dictionary words
  const lowerPassword = password.toLowerCase();
  const hasDictionary = COMMON_WORDS.some(word => lowerPassword.includes(word));
  
  // Check common passwords
  const isCommonPassword = COMMON_PASSWORDS.has(lowerPassword);

  // Check sequential patterns
  const hasSequential = /(abc|bcd|cde|def|efg|fgh|ghi|hij|ijk|jkl|klm|lmn|mno|nop|opq|pqr|qrs|rst|stu|tuv|uvw|vwx|wxy|xyz|123|234|345|456|567|678|789|012|890|qwe|wer|ert|rty|tyu|yui|uio|iop|asd|sdf|dfg|fgh|ghj|hjk|jkl|zxcv|xcvb|cvbn).*/i.test(password);

  // Check repeated characters
  const hasRepeated = /(.)\1{2,}/.test(password);

  // Calculate score
  let score = 0;

  // Length scoring
  if (length >= 8) score += 10;
  if (length >= 12) score += 10;
  if (length >= 16) score += 10;
  if (length >= 20) score += 5;

  // Character variety
  if (hasUpperCase) score += 10;
  if (hasLowerCase) score += 10;
  if (hasNumbers) score += 10;
  if (hasSymbols) score += 15;

  // Entropy bonus
  if (entropy >= 50) score += 10;
  if (entropy >= 80) score += 5;

  // Penalties
  if (isCommonPassword) score -= 50;
  if (hasDictionary) score -= 20;
  if (hasSequential) score -= 15;
  if (hasRepeated) score -= 10;
  if (length < 8) score -= 20;

  // Clamp score
  score = Math.max(0, Math.min(100, score));

  // Determine strength
  let strength: "WEAK" | "MEDIUM" | "STRONG";
  if (score < 40) strength = "WEAK";
  else if (score < 70) strength = "MEDIUM";
  else strength = "STRONG";

  // Estimate crack time
  const crackTime = estimateCrackTime(entropy, score);

  // Generate suggestions
  const suggestions: string[] = [];
  if (length < 12) suggestions.push("Use at least 12 characters");
  if (!hasUpperCase) suggestions.push("Add uppercase letters");
  if (!hasLowerCase) suggestions.push("Add lowercase letters");
  if (!hasNumbers) suggestions.push("Add numbers");
  if (!hasSymbols) suggestions.push("Add symbols (!@#$%^&*)");
  if (hasDictionary) suggestions.push("Avoid common words or names");
  if (hasSequential) suggestions.push("Avoid sequential patterns like '123' or 'abc'");
  if (hasRepeated) suggestions.push("Avoid repeated characters");
  if (isCommonPassword) suggestions.push("This is a commonly used password - change it immediately");
  if (score >= 70) suggestions.push("Excellent! This is a strong password.");
  if (score >= 40 && score < 70) suggestions.push("Good start, but you can make it stronger.");

  const explanation = generateExplanation(score, strength, length, entropy);

  return {
    score,
    strength,
    length,
    entropy: Math.round(entropy * 100) / 100,
    hasUpperCase,
    hasLowerCase,
    hasNumbers,
    hasSymbols,
    hasDictionary,
    hasSequential,
    hasRepeated,
    crackTime,
    suggestions,
    explanation,
  };
}

function estimateCrackTime(entropy: number, score: number): string {
  if (score < 10) return "Instantly";
  if (score < 25) return "Seconds";
  if (score < 40) return "Minutes";
  if (score < 55) return "Hours";
  if (score < 70) return "Days";
  if (score < 85) return "Months";
  if (score < 95) return "Years";
  return "Centuries";
}

function generateExplanation(score: number, strength: string, length: number, entropy: number): string {
  if (strength === "WEAK") {
    return `This password is ${length} characters long with ${Math.round(entropy)} bits of entropy. It can be cracked ${estimateCrackTime(entropy, score)}. Attackers can easily guess or brute-force this password. Consider using a longer, more complex passphrase.`;
  } else if (strength === "MEDIUM") {
    return `This password is ${length} characters long with ${Math.round(entropy)} bits of entropy. It would take ${estimateCrackTime(entropy, score)} to crack. Adding more variety (symbols, numbers, mixed case) would significantly improve its strength.`;
  } else {
    return `Excellent! This password is ${length} characters long with ${Math.round(entropy)} bits of entropy. It would take ${estimateCrackTime(entropy, score)} to crack using current technology. This is a secure password.`;
  }
}

// URL Scanner
export type RiskLevel = "LOW" | "MEDIUM" | "HIGH" | "CRITICAL";

export interface UrlAnalysis {
  riskLevel: RiskLevel;
  score: number;
  isHttps: boolean;
  domainAge: string;
  typosquatting: boolean;
  homograph: boolean;
  suspiciousKeywords: boolean;
  urlStructure: string;
  reputation: string;
  explanation: string;
  isTrustedDomain: boolean;
  detectedIndicators: string[];
  trustIndicators: string[];
}

// Trusted well-known domains - these are legitimate and should return 0% threat
const TRUSTED_DOMAINS = new Set([
  "google.com", "google.co.in", "google.co.uk", "google.ca", "google.com.au",
  "facebook.com", "fb.com",
  "youtube.com", "youtu.be",
  "twitter.com", "x.com",
  "instagram.com",
  "linkedin.com",
  "github.com", "github.io",
  "wikipedia.org",
  "microsoft.com", "live.com", "office.com", "microsoftonline.com", "azure.com",
  "apple.com", "icloud.com",
  "amazon.com", "amazon.in", "amazon.co.uk", "aws.amazon.com",
  "openai.com", "chat.openai.com",
  "netflix.com",
  "reddit.com",
  "stackoverflow.com", "stackexchange.com",
  "medium.com",
  "dropbox.com",
  "slack.com",
  "zoom.us",
  "whatsapp.com",
  "telegram.org",
  "spotify.com",
  "airbnb.com",
  "ebay.com",
  "paypal.com",
  "adobe.com",
  "canva.com",
  "notion.so",
  "vercel.app", "vercel.com",
  "supabase.com", "supabase.co",
  "nepal.gov.np", "nepalpolice.gov.np",
  "cyberbureau.nepalpolice.gov.np",
  "ncell.com.np", "ntc.net.np"
]);

// Brands and their correct domain suffixes - used to detect typosquatting
const BRAND_DOMAINS = [
  { name: "google", domains: ["google.com", "google.co.in", "google.co.uk"] },
  { name: "facebook", domains: ["facebook.com", "fb.com"] },
  { name: "youtube", domains: ["youtube.com", "youtu.be"] },
  { name: "twitter", domains: ["twitter.com", "x.com"] },
  { name: "instagram", domains: ["instagram.com"] },
  { name: "linkedin", domains: ["linkedin.com"] },
  { name: "github", domains: ["github.com", "github.io"] },
  { name: "wikipedia", domains: ["wikipedia.org"] },
  { name: "microsoft", domains: ["microsoft.com", "live.com", "office.com"] },
  { name: "apple", domains: ["apple.com", "icloud.com"] },
  { name: "amazon", domains: ["amazon.com", "amazon.in"] },
  { name: "paypal", domains: ["paypal.com"] },
  { name: "netflix", domains: ["netflix.com"] },
  { name: "openai", domains: ["openai.com"] },
  { name: "spotify", domains: ["spotify.com"] },
  { name: "whatsapp", domains: ["whatsapp.com"] },
  { name: "telegram", domains: ["telegram.org"] },
  { name: "dropbox", domains: ["dropbox.com"] },
];

// Phishing/credential-harvesting keywords that appear in suspicious URL paths
// NOTE: These are checked against the PATH, not the domain
const PHISHING_PATH_KEYWORDS = [
  "verify-account", "account-verify", "secure-login", "login-secure",
  "password-reset", "unlock-account", "suspended-account", "confirm-identity",
  "verify-identity", "update-payment", "confirm-account", "secure-checkout",
  "wallet-verify", "bank-verify", "2fa-verify", "otp-verify", "security-check",
  "account-alert", "unusual-activity", "login-verification", "identity-confirm",
  "password-confirm", "ssn-verify", "tax-refund", "prize-claim", "lottery-winner",
  "inheritance-claim", "refund-processing", "gift-card", "free-iphone", "free-voucher"
];

// Suspicious TLDs commonly used for phishing
const SUSPICIOUS_TLDS = new Set([
  ".tk", ".ml", ".ga", ".cf", ".gq", ".xyz", ".top", ".icu",
  ".rest", ".click", ".link", ".info", ".biz", ".stream", ".download",
  ".country", ".science", ".review", ".work", ".men", ".loan", ".date", ".win"
]);

// Typosquatting patterns - misspelled versions of well-known brands
const TYPOSQUAT_PATTERNS = [
  // Character substitution (0 for o, 1 for l, etc.)
  { pattern: /g0{2,}gle/i, name: "Google" },
  { pattern: /gogle|gooogle|goolge|googel|googlee|goog1e|g00gle/i, name: "Google" },
  { pattern: /facebo0k|facebok|faceb00k|fac3book|facobook|fa-cebook|faceboo[k]{3,}/i, name: "Facebook" },
  { pattern: /faceb00k-login|fb-login|fcebook|fasebook/i, name: "Facebook" },
  { pattern: /paypa1|paypai|paypaI|pay-pal|paypa1-login|paypall/i, name: "PayPal" },
  { pattern: /arnazon|arnazone|amazzon|amazonn|amaz0n|amzon/i, name: "Amazon" },
  { pattern: /micros0ft|micr0soft|microsfot|microsoftt/i, name: "Microsoft" },
  { pattern: /app1e|aple|appple|app1e-id/i, name: "Apple" },
  { pattern: /youtub3|yutube|youtube-login|y0utube/i, name: "YouTube" },
  { pattern: /instagr4m|instagrarn|insta-gram/i, name: "Instagram" },
  { pattern: /1inkedin|link3din|linked1n/i, name: "LinkedIn" },
  { pattern: /tw1tter|twitt3r|twiter|tvvitter/i, name: "Twitter" },
  { pattern: /netf1ix|netfl1x|netflixx|netfIix/i, name: "Netflix" },
  { pattern: /whatsappp|whats-ap|what5app/i, name: "WhatsApp" },
  { pattern: /wh4tsapp|whtsapp|whatsap/i, name: "WhatsApp" },
];

// Suspicious path patterns for credential harvesting
const CREDENTIAL_PATTERNS = [
  /\/login(?:\/|$|[?#])/i,
  /\/signin(?:\/|$|[?#])/i,
  /\/verify(?:\/|$|[?#])/i,
  /\/account\/?(?:update|verify|confirm)?/i,
  /\/secure(?:\/|$|[?#])/i,
  /\/auth(?:\/|$|[?#])/i,
  /\/password(?:-|\/)/i,
  /\/wallet(?:\/|$|[?#])/i,
  /\/payment(?:\/|$|[?#])/i,
];

// Unicode homograph lookalike characters (Cyrillic, Greek, etc.)
const HOMOGRAPH_CHARS: Record<string, string> = {
  'а': 'a', 'е': 'e', 'о': 'o', 'р': 'p', 'с': 'c', 'у': 'y',
  'х': 'x', 'н': 'h', 'к': 'k', 'м': 'm', 'т': 't', 'в': 'b',
  'і': 'i', 'ї': 'i', 'ј': 'j', 'ѕ': 's', 'ɡ': 'g', 'ɩ': 'l',
  'ϲ': 'c', 'ο': 'o', 'ρ': 'p', 'τ': 't', 'υ': 'y', 'ι': 'i',
};

export function analyzeUrl(inputUrl: string): UrlAnalysis {
  // Normalize URL
  let normalizedUrl = inputUrl.trim().toLowerCase();
  if (!/^https?:\/\//i.test(normalizedUrl)) {
    normalizedUrl = "https://" + normalizedUrl;
  }

  let urlObj: URL;
  try {
    urlObj = new URL(normalizedUrl);
  } catch {
    // Invalid URL - high risk
    return {
      riskLevel: "HIGH",
      score: 65,
      isHttps: false,
      domainAge: "Unknown",
      typosquatting: false,
      homograph: false,
      suspiciousKeywords: true,
      urlStructure: "Invalid or malformed URL format",
      reputation: "Malformed URL",
      explanation: "This URL is malformed or invalid. Malformed URLs are often used in phishing attacks to bypass security filters.",
      isTrustedDomain: false,
      detectedIndicators: ["Malformed URL structure"],
      trustIndicators: [],
    };
  }

  const isHttps = urlObj.protocol === "https:";
  const hostname = urlObj.hostname.toLowerCase();
  const path = urlObj.pathname.toLowerCase();
  const fullUrl = urlObj.href.toLowerCase();

  // Remove www. prefix for domain matching
  const domainWithoutWww = hostname.startsWith("www.") ? hostname.slice(4) : hostname;
  const registrableDomain = getRegistrableDomain(domainWithoutWww);

  // Detect indicators
  const detectedIndicators: string[] = [];
  const trustIndicators: string[] = [];

  let score = 0;
  let isTrustedDomain = TRUSTED_DOMAINS.has(registrableDomain);

  // ==========================================
  // POSITIVE TRUST INDICATORS (reduce score)
  // ==========================================

  // 1. Valid HTTPS
  if (isHttps) {
    trustIndicators.push("Uses HTTPS encryption");
  } else {
    score += 25;
    detectedIndicators.push("No HTTPS encryption - data is transmitted unencrypted");
  }

  // 2. Trusted domain
  if (isTrustedDomain) {
    trustIndicators.push(`Belongs to well-known trusted domain (${registrableDomain})`);
  }

  // 3. Trusted TLD
  const trustedTld = /\.(com|org|net|edu|gov|io|dev|app|co|in|com\.np|org\.np|edu\.np|gov\.np)$/i.test(registrableDomain);
  if (trustedTld) {
    trustIndicators.push("Uses a trusted top-level domain");
  }

  // 4. Not using IP address
  const isIpAddress = /^\d+\.\d+\.\d+\.\d+$/.test(domainWithoutWww);
  if (isIpAddress) {
    score += 30;
    detectedIndicators.push("Uses a raw IP address instead of a domain name - highly unusual for legitimate services");
  } else {
    trustIndicators.push("Uses a proper domain name");
  }

  // ==========================================
  // NEGATIVE RISK INDICATORS (increase score)
  // ==========================================

  // 5. Typosquatting / misspelled brand
  let typosquatting = false;
  for (const tp of TYPOSQUAT_PATTERNS) {
    if (tp.pattern.test(hostname)) {
      typosquatting = true;
      detectedIndicators.push(`Misspelled/typosquatted ${tp.name} domain detected`);
      score += 45;
      break;
    }
  }

  // Check for brand names in wrong domain (e.g., facebook-security.com)
  if (!typosquatting && !isTrustedDomain) {
    for (const brand of BRAND_DOMAINS) {
      const brandMention = hostname.includes(brand.name);
      const isActualBrandDomain = brand.domains.some(d => registrableDomain === d || registrableDomain.endsWith("." + d));
      if (brandMention && !isActualBrandDomain) {
        typosquatting = true;
        detectedIndicators.push(`Impersonates ${brand.name.charAt(0).toUpperCase() + brand.name.slice(1)} - brand name used in non-official domain`);
        score += 35;
        break;
      }
    }
  }

  // 6. Homograph attack (Unicode lookalike characters)
  let homograph = false;
  const unicodeChars = hostname.match(/[^\x00-\x7F]/g);
  if (unicodeChars && unicodeChars.length > 0) {
    homograph = true;
    detectedIndicators.push("Contains non-ASCII lookalike characters (internationalized domain attack)");
    score += 40;
  }

  // 7. Suspicious keywords in path (phishing indicators)
  const suspiciousKeywords = PHISHING_PATH_KEYWORDS.some(kw => path.includes(kw));
  if (suspiciousKeywords) {
    const foundKw = PHISHING_PATH_KEYWORDS.find(kw => path.includes(kw));
    detectedIndicators.push(`Contains phishing-related path keyword: "${foundKw}"`);
    score += 30;
  }

  // 8. Credential harvesting patterns
  const hasCredentialPattern = CREDENTIAL_PATTERNS.some(pattern => pattern.test(path));
  if (hasCredentialPattern && !isTrustedDomain) {
    detectedIndicators.push("Login/credential collection path on non-trusted domain");
    score += 25;
  }

  // 9. Suspicious TLD
  const suspiciousTld = SUSPICIOUS_TLDS.has("." + registrableDomain.split(".").pop());
  if (suspiciousTld && !isTrustedDomain) {
    detectedIndicators.push("Uses a TLD commonly associated with phishing/malware");
    score += 20;
  }

  // 10. Excessive hyphens
  const hyphenCount = (domainWithoutWww.match(/-/g) || []).length;
  if (hyphenCount >= 2) {
    detectedIndicators.push(`Contains ${hyphenCount} hyphens - common in phishing domains`);
    score += 15;
  }

  // 11. @ symbol in URL (credential phishing)
  if (fullUrl.includes("@")) {
    detectedIndicators.push("Contains @ symbol - can trick users into thinking the URL is different");
    score += 30;
  }

  // 12. Encoded characters
  const encodedChars = fullUrl.match(/%[0-9a-f]{2}/g) || [];
  if (encodedChars.length >= 3) {
    detectedIndicators.push("Contains URL-encoded characters - used to obfuscate malicious links");
    score += 15;
  }

  // 13. Excessive subdomains
  const subdomainCount = domainWithoutWww.split(".").length;
  if (subdomainCount > 3 && !isTrustedDomain) {
    detectedIndicators.push("Unusually long subdomain chain");
    score += 10;
  }

  // 14. Long URL
  if (fullUrl.length > 100) {
    detectedIndicators.push("Abnormally long URL");
    score += 5;
  }

  // 15. Query parameters with suspicious values
  const suspiciousParams = /(password|username|email|token|session|otp|credit|card|ssn|cvv|pin)=/i.test(fullUrl);
  if (suspiciousParams) {
    detectedIndicators.push("Sensitive data in URL query parameters");
    score += 25;
  }

  // 16. Port in URL (unusual for web)
  if (urlObj.port && urlObj.port !== "443" && urlObj.port !== "80") {
    detectedIndicators.push(`Uses non-standard port ${urlObj.port} - common in phishing infrastructure`);
    score += 15;
  }

  // If trusted domain, ensure score stays at 0 unless there are STRONG malicious indicators
  if (isTrustedDomain && !typosquatting && !homograph) {
    const strongIndicators = [
      detectedIndicators.some(i => i.includes("IP address")),
      detectedIndicators.some(i => i.includes("@ symbol")),
      detectedIndicators.some(i => i.includes("Non-standard port")),
    ];
    if (!strongIndicators.some(Boolean)) {
      score = 0;
      detectedIndicators.length = 0;
    }
  }

  // Determine URL structure
  let urlStructure = "Standard URL structure";
  if (isIpAddress) {
    urlStructure = "Uses raw IP address instead of domain name";
  } else if (subdomainCount > 3) {
    urlStructure = "Unusually long subdomain chain";
  } else if (fullUrl.length > 100) {
    urlStructure = "Abnormally long URL";
  } else if (fullUrl.includes("@")) {
    urlStructure = "Contains @ symbol (potential credential phishing)";
  }

  // Clamp score
  score = Math.max(0, Math.min(100, score));

  // Determine risk level with improved categories
  let riskLevel: RiskLevel;
  let reputation: string;

  if (score >= 81) {
    riskLevel = "CRITICAL";
    reputation = "Dangerous - do not visit";
  } else if (score >= 61) {
    riskLevel = "HIGH";
    reputation = "High risk - potentially dangerous";
  } else if (score >= 31) {
    riskLevel = "MEDIUM";
    reputation = "Suspicious - proceed with caution";
  } else if (score >= 11) {
    riskLevel = "MEDIUM";
    reputation = "Low risk - some indicators present";
  } else {
    riskLevel = "LOW";
    reputation = "Safe - no risk indicators";
  }

  // Generate detailed explanation
  let explanation: string;

  if (score === 0) {
    explanation = `This website appears to be legitimate. It uses ${isHttps ? "HTTPS encryption" : "standard HTTP"}, belongs to a trusted domain (${registrableDomain}), and shows no indicators of phishing, malware, or suspicious behavior.`;
  } else if (riskLevel === "CRITICAL") {
    explanation = `This URL shows multiple critical risk indicators: ${detectedIndicators.join("; ")}. It may attempt to steal your credentials or install malware. Do not visit this website.`;
  } else if (riskLevel === "HIGH") {
    explanation = `This URL contains several suspicious elements: ${detectedIndicators.join("; ")}. It may be a phishing attempt or malicious website. Exercise extreme caution.`;
  } else if (riskLevel === "MEDIUM" && score >= 31) {
    explanation = `This URL shows concerning indicators: ${detectedIndicators.join("; ")}. It may be impersonating a legitimate service. Verify before entering any sensitive information.`;
  } else if (riskLevel === "MEDIUM") {
    explanation = `This URL has minor risk indicators: ${detectedIndicators.length > 0 ? detectedIndicators.join("; ") : "no significant indicators"}. Exercise caution when providing personal information.`;
  } else {
    explanation = "This URL appears to be safe with no significant risk indicators detected.";
  }

  return {
    riskLevel,
    score,
    isHttps,
    domainAge: domainAgeFromDomain(domainWithoutWww),
    typosquatting,
    homograph,
    suspiciousKeywords,
    urlStructure,
    reputation,
    explanation,
    isTrustedDomain,
    detectedIndicators,
    trustIndicators,
  };
}

function getRegistrableDomain(hostname: string): string {
  const parts = hostname.split(".");
  if (parts.length <= 2) return hostname;
  
  // Handle country-code TLDs (e.g., .co.uk, .com.np, .org.np)
  const ccTlds = new Set([
    "co.uk", "org.uk", "com.np", "org.np", "edu.np", "gov.np",
    "com.au", "co.in", "co.jp", "com.br", "co.za"
  ]);
  
  const lastTwo = parts.slice(-2).join(".");
  if (ccTlds.has(lastTwo)) {
    return parts.slice(-3).join(".");
  }
  
  return parts.slice(-2).join(".");
}

function regionMatches(domain: string, pattern: string): boolean {
  return domain.includes(pattern) || domain.startsWith(pattern) || domain.endsWith(pattern);
}

function domainAgeFromDomain(domain: string): string {
  if (!domain) return "Unknown";
  if (domain.split(".").length > 3) return "Recently registered (suspicious)";
  return "Unknown (use WHOIS lookup for details)";
}

// Email Breach Check
export interface BreachInfo {
  email: string;
  isBreached: boolean;
  breachCount: number;
  breaches: Array<{
    name: string;
    domain: string;
    date: string;
    dataTypes: string[];
    description: string;
  }>;
  recommendedActions: string[];
}

export function checkEmailBreach(email: string): BreachInfo {
  // Mock implementation - in production, connect to Have I Been Pwned API
  const hashedEmail = hashEmail(email);
  const mockBreaches = generateMockBreaches(hashEmail(email));

  const isBreached = mockBreaches.length > 0;

  const recommendedActions = isBreached
    ? [
        "Change your password immediately on the affected accounts",
        "Enable MFA (Multi-Factor Authentication) on all accounts",
        "Review your login activity for suspicious access",
        "Save new passwords securely in a password manager",
        "Be wary of phishing emails targeting your compromised email",
      ]
    : [
        "Your email appears to be safe. Keep using strong, unique passwords.",
        "Enable MFA wherever possible for extra protection.",
        "Use a password manager to maintain unique passwords.",
      ];

  return {
    email,
    isBreached,
    breachCount: mockBreaches.length,
    breaches: mockBreaches,
    recommendedActions,
  };
}

function hashEmail(email: string): string {
  // Simple hash for demo - in production use SHA-256 via crypto
  let hash = 0;
  for (let i = 0; i < email.length; i++) {
    const char = email.charCodeAt(i);
    hash = ((hash << 5) - hash) + char;
    hash = hash & hash;
  }
  return Math.abs(hash).toString(16);
}

function generateMockBreaches(hash: string): Array<{
  name: string;
  domain: string;
  date: string;
  dataTypes: string[];
  description: string;
}> {
  const breaches = [
    {
      name: "Adobe",
      domain: "adobe.com",
      date: "2013-10-04",
      dataTypes: ["Email addresses", "Password hints", "Passwords", "Usernames"],
      description: "In October 2013, 153 million Adobe accounts were compromised.",
    },
    {
      name: "LinkedIn",
      domain: "linkedin.com",
      date: "2012-05-05",
      dataTypes: ["Email addresses", "Passwords"],
      description: "In May 2016, data scraped from LinkedIn was shared.",
    },
    {
      name: "Dropbox",
      domain: "dropbox.com",
      date: "2012-07-01",
      dataTypes: ["Email addresses", "Passwords"],
      description: "In 2012, Dropbox suffered a data breach.",
    },
    {
      name: "Canva",
      domain: "canva.com",
      date: "2019-05-24",
      dataTypes: ["Email addresses", "Passwords", "Usernames"],
      description: "In May 2019, 137 million Canva users' data was breached.",
    },
    {
      name: "Tumblr",
      domain: "tumblr.com",
      date: "2013-02-28",
      dataTypes: ["Email addresses", "Passwords"],
      description: "In early 2013, Tumblr suffered a data breach.",
    },
  ];

  // Use hash to deterministically select breaches
  const hashNum = parseInt(hash.slice(0, 4), 16) || 0;
  const count = hashNum % 3; // 0-2 breaches for demo
  
  if (count === 0) return [];
  
  // Select breaches based on hash
  const selected = [];
  for (let i = 0; i < count; i++) {
    const index = (hashNum + i) % breaches.length;
    selected.push(breaches[index]);
  }
  
  return selected;
}

// Password Generator
export interface PasswordOptions {
  length: number;
  uppercase: boolean;
  lowercase: boolean;
  numbers: boolean;
  symbols: boolean;
  pronounceable: boolean;
  passphrase: boolean;
}

const PRONOUNCEABLE_VOWELS = "aeiou";
const PRONOUNCEABLE_CONSONANTS = "bcdfghjklmnpqrstvwxyz";
const SYMBOLS = "!@#$%^&*()_+-=[]{};:,.<>?";
const PASS_WORDS = ["Aster", "River", "Mango", "Lotus", "Himal", "Ganga", "Cloud", "Stone", "Bright", "Silent", "Golden", "Crimson", "Solar", "Lunar", "Velvet", "Quartz"];

export function generatePassword(options: PasswordOptions): string {
  if (options.passphrase) {
    return generatePassphrase(options.length);
  }

  if (options.pronounceable) {
    return generatePronounceable(options.length);
  }

  const chars: string[] = [];
  if (options.uppercase) chars.push("ABCDEFGHIJKLMNOPQRSTUVWXYZ");
  if (options.lowercase) chars.push("abcdefghijklmnopqrstuvwxyz");
  if (options.numbers) chars.push("0123456789");
  if (options.symbols) chars.push(SYMBOLS);

  if (chars.length === 0) {
    chars.push("abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789");
  }

  const availableChars = chars.join("");
  const password: string[] = [];

  // Ensure at least one of each selected type
  chars.forEach(set => {
    if (password.length < options.length) {
      password.push(set[Math.floor(Math.random() * set.length)]);
    }
  });

  // Fill the rest randomly
  while (password.length < options.length) {
    password.push(availableChars[Math.floor(Math.random() * availableChars.length)]);
  }

  // Shuffle
  for (let i = password.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [password[i], password[j]] = [password[j], password[i]];
  }

  return password.join("").slice(0, options.length);
}

function generatePronounceable(length: number): string {
  let password = "";
  let useVowel = Math.random() > 0.5;

  while (password.length < length) {
    const chars = useVowel ? PRONOUNCEABLE_VOWELS : PRONOUNCEABLE_CONSONANTS;
    password += chars[Math.floor(Math.random() * chars.length)];
    useVowel = !useVowel;
  }

  // Capitalize first letter and add number
  password = password.charAt(0).toUpperCase() + password.slice(1);
  password += Math.floor(Math.random() * 10);

  return password.slice(0, length);
}

function generatePassphrase(length: number): string {
  const words: string[] = [];
  const targetWords = Math.max(3, Math.floor(length / 5));

  for (let i = 0; i < targetWords; i++) {
    words.push(PASS_WORDS[Math.floor(Math.random() * PASS_WORDS.length)]);
  }

  let passphrase = words.join("!");
  
  // Add a number and symbol if not too long
  if (passphrase.length < length - 3) {
    passphrase += "!" + Math.floor(Math.random() * 100);
  }

  return passphrase;
}

// Scam Message Analyzer
export interface ScamAnalysis {
  scamProbability: number;
  riskLevel: "LOW" | "MEDIUM" | "HIGH" | "CRITICAL";
  detectedSignals: string[];
  explanation: string;
  recommendedActions: string[];
}

const SCAM_PATTERNS = {
  urgency: /\b(urgent|immediately|now|asap|act now|limited time|last chance|hurry|expires? today)\b/gi,
  moneyTransfer: /\b(wire|transfer|send money|western union|bitcoin|crypto|payment)\b/gi,
  prize: /\b(congratulations|winner|prize|lottery|jackpot|you have won|claim your)\b/gi,
  giftCard: /\b(itunes|google play|amazon gift|gift card)\b/gi,
  government: /\b(irs|tax|government|authority|police|court|legal action|arrest|warrant)\b/gi,
  bankAlert: /\b(bank|account.*suspend|account.*lock|verify.*account|security.*alert|unusual.*activity)\b/gi,
  otpPhishing: /\b(otp|one time|verification code|security code|pin)\b/gi,
  inheritance: /\b(inheritance|bequest|fortune|million|billion)\b/gi,
  loveScam: /\b(marry|dating|love|romance|soulmate)\b/gi,
  remoteAccess: /\b(anydesk|teamviewer|remote access|screen share|install.*software|download.*app)\b/gi,
  paymentPassword: /\b(password|credit card|debit card|card number|cvv|pin code)\b/gi,
};

export function analyzeScamMessage(message: string): ScamAnalysis {
  const detectedSignals: string[] = [];
  let score = 0;

  // Check each pattern
  if (SCAM_PATTERNS.urgency.test(message)) {
    detectedSignals.push("Urgency tactics detected - scammers create false time pressure");
    score += 15;
  }
  if (SCAM_PATTERNS.moneyTransfer.test(message)) {
    detectedSignals.push("Requests for money transfer present");
    score += 20;
  }
  if (SCAM_PATTERNS.prize.test(message)) {
    detectedSignals.push("Mentions of winning prizes or lottery");
    score += 25;
  }
  if (SCAM_PATTERNS.giftCard.test(message)) {
    detectedSignals.push("Requests for gift card payments");
    score += 30;
  }
  if (SCAM_PATTERNS.government.test(message)) {
    detectedSignals.push("Impersonates government authorities");
    score += 25;
  }
  if (SCAM_PATTERNS.bankAlert.test(message)) {
    detectedSignals.push("Impersonates banking institutions");
    score += 25;
  }
  if (SCAM_PATTERNS.otpPhishing.test(message)) {
    detectedSignals.push("Requests for OTP or verification codes");
    score += 20;
  }
  if (SCAM_PATTERNS.inheritance.test(message)) {
    detectedSignals.push("Inheritance or unexpected fortune claims");
    score += 30;
  }
  if (SCAM_PATTERNS.loveScam.test(message)) {
    detectedSignals.push("Romance scam indicators");
    score += 20;
  }
  if (SCAM_PATTERNS.remoteAccess.test(message)) {
    detectedSignals.push("Requests for remote access to your device");
    score += 35;
  }
  if (SCAM_PATTERNS.paymentPassword.test(message)) {
    detectedSignals.push("Requests sensitive payment or password information");
    score += 30;
  }

  // Check for suspicious links
  const linkMatches = message.match(/https?:\/\/[^\s]+/g) || [];
  if (linkMatches.length > 0) {
    const shorteners = linkMatches.filter(url => /bit\.ly|tinyurl|goo\.gl|t\.co|is\.gd/i.test(url));
    if (shorteners.length > 0) {
      detectedSignals.push("Uses URL shorteners to hide the true destination");
      score += 20;
    }
  }

  // Reset regex lastIndex
  Object.values(SCAM_PATTERNS).forEach(pattern => pattern.lastIndex = 0);

  // Calculate risk level
  let riskLevel: "LOW" | "MEDIUM" | "HIGH" | "CRITICAL";
  if (score >= 80) riskLevel = "CRITICAL";
  else if (score >= 50) riskLevel = "HIGH";
  else if (score >= 25) riskLevel = "MEDIUM";
  else riskLevel = "LOW";

  // Clamp probability
  const scamProbability = Math.min(100, Math.max(5, score));

  let explanation = "";
  if (riskLevel === "CRITICAL") {
    explanation = "This message shows strong indicators of a sophisticated scam. Do not respond, click any links, or provide any personal information.";
  } else if (riskLevel === "HIGH") {
    explanation = "This message contains multiple scam indicators. Be extremely cautious - it is likely a phishing or fraud attempt.";
  } else if (riskLevel === "MEDIUM") {
    explanation = "This message shows some scam patterns. Verify the source carefully before responding.";
  } else {
    explanation = "This message appears to be low risk. Still, always be cautious with unexpected requests for personal information.";
  }

  const recommendedActions = [
    "Do not click on any links in the message",
    "Do not provide personal or financial information",
    "Block the sender immediately",
    "Report the scam to authorities",
    riskLevel === "CRITICAL" ? "Contact Nepal Police Cyber Bureau immediately" : "Consider contacting a cybersecurity expert",
  ];

  return {
    scamProbability,
    riskLevel,
    detectedSignals,
    explanation,
    recommendedActions,
  };
}

// Security Score Calculator
export function calculateSecurityScore(factors: {
  weakPasswords: number;
  reusedPasswords: number;
  breachedAccounts: number;
  mfaEnabled: boolean;
  strongPasswords: number;
  browserUpdated: boolean;
  safeBrowsingEnabled: boolean;
}): { score: number; roadmap: string[] } {
  let score = 50; // Start at neutral
  const roadmap: string[] = [];

  // Deductions
  score -= factors.weakPasswords * 15;
  if (factors.weakPasswords > 0) {
    roadmap.push(`Strengthen ${factors.weakPasswords} weak password${factors.weakPasswords > 1 ? "s" : ""} (+${factors.weakPasswords * 15} points)`);
  }

  score -= factors.reusedPasswords * 20;
  if (factors.reusedPasswords > 0) {
    roadmap.push(`Create unique passwords for reused accounts (+${factors.reusedPasswords * 20} points)`);
  }

  score -= factors.breachedAccounts * 25;
  if (factors.breachedAccounts > 0) {
    roadmap.push(`Secure ${factors.breachedAccounts} breached account${factors.breachedAccounts > 1 ? "s" : ""} (+${factors.breachedAccounts * 25} points)`);
  }

  // Additions
  if (factors.mfaEnabled) {
    score += 20;
  } else {
    roadmap.push("Enable Multi-Factor Authentication (+20 points)");
  }

  score += factors.strongPasswords * 15;
  if (factors.strongPasswords > 0) {
    roadmap.push(`Maintain ${factors.strongPasswords} strong password${factors.strongPasswords > 1 ? "s" : ""} (+${factors.strongPasswords * 15} points)`);
  }

  if (factors.browserUpdated) {
    score += 10;
  } else {
    roadmap.push("Update your browser to the latest version (+10 points)");
  }

  if (factors.safeBrowsingEnabled) {
    score += 10;
  } else {
    roadmap.push("Enable Safe Browsing in your browser (+10 points)");
  }

  // Clamp
  score = Math.max(0, Math.min(100, score));

  return { score, roadmap };
}