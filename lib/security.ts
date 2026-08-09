// CyberShield Nepal - Core Security Analysis Utilities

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
export interface UrlAnalysis {
  riskLevel: "LOW" | "MEDIUM" | "HIGH" | "CRITICAL";
  score: number;
  isHttps: boolean;
  domainAge: string;
  typosquatting: boolean;
  homograph: boolean;
  suspiciousKeywords: boolean;
  urlStructure: string;
  reputation: string;
  explanation: string;
}

const SUSPICIOUS_KEYWORDS = [
  "login", "verify", "account", "secure", "update", "confirm",
  "bank", "paypal", "google", "facebook", "apple", "microsoft",
  "alert", "suspended", "unlock", "free", "prize", "winner",
  "lottery", "inheritance", "refund"
];

const TYPOSQUAT_TERMS = [
  "g00gle", "gooogle", "gogle", "facebo0k", "facebok", "faceb00k",
  "fac3book", "facobook", "fa-cebook", "paypa1", "paypai", "paypaI",
  "arnazon", "arnazone", "amazzon", "amazonn"
];

export function analyzeUrl(url: string): UrlAnalysis {
  let score = 0;
  let riskLevel: "LOW" | "MEDIUM" | "HIGH" | "CRITICAL" = "LOW";

  // Normalize URL
  const normalizedUrl = url.trim().toLowerCase();
  const isHttps = normalizedUrl.startsWith("https://");
  const hasHttp = normalizedUrl.startsWith("http://");
  
  // HTTPS check
  if (!hasHttp && !isHttps) {
    score += 20;
  } else if (!isHttps && hasHttp) {
    score += 30;
  }

  // Typosquatting check
  const typosquatting = TYPOSQUAT_TERMS.some(term => normalizedUrl.includes(term));

  // Homograph attack check (look for lookalike characters)
  const homograph = /[а-яА-Я]/i.test(normalizedUrl) || 
    /[аеоіуе]/i.test(normalizedUrl.toLowerCase().replace(/[a-z0-9.-]/g, ""));

  // Suspicious keywords
  const suspiciousKeywords = SUSPICIOUS_KEYWORDS.some(keyword => 
    normalizedUrl.includes(keyword)
  );

  // URL structure analysis
  let urlStructure = "Standard URL structure";
  const parts = normalizedUrl.split("/");
  const domain = parts[2] || "";
  
  if (regionMatches(domain, "ip")) {
    score += 25;
    urlStructure = "Uses raw IP address instead of domain name";
  } else if (domain.split(".").length > 3) {
    score += 10;
    urlStructure = "Unusually long subdomain chain";
  }
  
  if (normalizedUrl.includes("@")) {
    score += 30;
    urlStructure = "Contains @ symbol (potential credential phishing)";
  }

  if (normalizedUrl.includes("-")) {
    score += 5;
  }

  if (normalizedUrl.length > 75) {
    score += 5;
    urlStructure = "Abnormally long URL";
  }

  // Apply scores
  if (typosquatting) score += 40;
  if (homograph) score += 35;
  if (suspiciousKeywords) score += 15;

  // Calculate reputation based on score
  let reputation = "Unknown";
  if (score >= 80) {
    riskLevel = "CRITICAL";
    reputation = "Reported malicious";
  } else if (score >= 60) {
    riskLevel = "HIGH";
    reputation = "Suspicious - potentially dangerous";
  } else if (score >= 30) {
    riskLevel = "MEDIUM";
    reputation = "Some risk indicators detected";
  } else {
    riskLevel = "LOW";
    reputation = "No obvious risk indicators";
  }

  // Clamp score
  score = Math.max(0, Math.min(100, score));

  // Generate explanation
  let explanation = "";
  if (riskLevel === "CRITICAL") {
    explanation = `This URL shows multiple critical risk indicators. It may attempt to steal your credentials or infect your device. Do not visit this website.`;
  } else if (riskLevel === "HIGH") {
    explanation = `This URL contains several suspicious elements that could indicate a phishing attack. Exercise extreme caution.`;
  } else if (riskLevel === "MEDIUM") {
    explanation = `This URL shows some potential risk indicators. Verify the website is legitimate before entering any sensitive information.`;
  } else {
    explanation = `This URL appears to be safe. No significant risk indicators were detected.`;
  }

  return {
    riskLevel,
    score,
    isHttps: hasHttp || isHttps,
    domainAge: domainAgeFromDomain(domain),
    typosquatting,
    homograph,
    suspiciousKeywords,
    urlStructure,
    reputation,
    explanation,
  };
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