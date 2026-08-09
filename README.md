<<<<<<< HEAD
# 🛡️ CyberShield Nepal

**AI-Powered Personal Cybersecurity & Digital Safety Platform for Nepal**

CyberShield Nepal is a production-ready, hackathon-level web application that helps users detect cybersecurity risks, understand threats, and take immediate corrective action. The platform follows the workflow: **Scan → Analyze → Explain → Fix → Protect**.

## 🚀 Features

### Core Security Tools
- **Password Analyzer** - Local-only password strength analysis (never transmitted)
- **Password Generator** - Generate unbreakable passwords with multiple modes
- **Email Breach Checker** - Check if your email appears in known data breaches
- **Phishing URL Scanner** - Detect dangerous links, typosquatting, and homograph attacks
- **Scam Message Analyzer** - AI-powered detection of SMS, WhatsApp, and email scams
- **AI Security Advisor** - Chatbot dedicated to cybersecurity education

### Protection Features
- **Security Score Engine** - Dynamic 0-100 scoring with improvement roadmap
- **Device Security Dashboard** - Windows and Android security checklists
- **Browser Security Audit** - Analyze browser security settings
- **Learning Center** - Educational courses with progress tracking and badges
- **Emergency Response Center** - Direct access to Nepal's official cyber authorities
- **Contact Cyber Expert** - Incident reporting with PDF report generation
- **Reports** - Downloadable security reports with recommendations

### Nepal-Specific Integrations
- **Hello Sarkar** - https://hellosarkar.gov.np
- **Nepal Police Cyber Bureau** - https://cyberbureau.nepalpolice.gov.np
- **Google Password Manager** - Direct integration guidance

## 🛠️ Tech Stack

### Frontend
- **React 18+** with **Next.js 15**
- **TypeScript** for type safety
- **Tailwind CSS** for styling
- **ShadCN UI** components
- **Framer Motion** for animations
- **Lucide React** icons
- **Recharts** for data visualization
- **React Hook Form** + **Zod** for forms

### Backend
- **Next.js API Routes**
- **Prisma ORM**
- **NextAuth.js** with email/password + Google OAuth
- **bcrypt** password hashing
- **JWT** secure sessions

### Database
- **PostgreSQL** (production)
- **SQLite** (local development fallback)

## 📦 Installation

### Prerequisites
- Node.js 18+
- npm or yarn
- PostgreSQL (or use SQLite for local dev)

### Setup

1. **Clone the repository**
```bash
git clone https://github.com/yourusername/cybershield-nepal.git
cd cybershield-nepal
```

2. **Install dependencies**
```bash
npm install
```

3. **Configure environment variables**
```bash
cp .env.example .env
# Edit .env with your values
```

4. **Set up the database**
```bash
# For SQLite (local dev), change DATABASE_URL in .env to:
# DATABASE_URL="file:./dev.db"

# Push schema to database
npm run db:push

# Seed with demo data
npm run db:seed
```

5. **Run the development server**
```bash
npm run dev
```

6. **Open the app**
```
http://localhost:3000
```

## 🔑 Demo Accounts

| Role | Email | Password |
|------|-------|----------|
| **Admin** | `admin@cybershieldnepal.com` | `Admin@CyberShield2026` |
| **User** | `demo@cybershieldnepal.com` | `Demo@User2026` |

## 🗄️ Database Schema

- **users** - User accounts with roles
- **password_scans** - Password analysis metadata (never raw passwords)
- **url_scans** - URL analysis results
- **email_checks** - Email breach check results
- **security_scores** - Historical security scores
- **activity_logs** - User activity tracking
- **expert_requests** - Cyber expert incident reports
- **reports** - Generated security reports
- **devices** - Connected device security status
- **notifications** - User notifications
- **learning_progress** - Course progress and badges

## 🔒 Security Features

- **HTTPS only** in production
- **CSRF protection** via NextAuth
- **Rate limiting** on registration
- **Input sanitization** with Zod validation
- **XSS prevention** with React escaping
- **SQL injection protection** via Prisma
- **Secure cookies** with JWT expiration
- **Password hashing** with bcrypt (12 rounds)
- **Local password analysis** - passwords never leave the browser
- **Privacy-first architecture** - only metadata stored

## 📱 Pages

### Public
- `/` - Landing page
- `/auth/signin` - Sign in
- `/auth/signup` - Sign up with password strength meter

### Dashboard (Authenticated)
- `/dashboard` - Security overview with score
- `/password-checker` - Password analysis and generation
- `/url-scanner` - Phishing URL detection
- `/email-checker` - Email breach checking
- `/scam-analyzer` - Scam message detection
- `/ai-advisor` - AI security chatbot
- `/learning` - Educational courses
- `/device-security` - Device security checklists
- `/browser-audit` - Browser security analysis
- `/reports` - Security report generation
- `/emergency` - Emergency response center
- `/contact-expert` - Expert incident reporting
- `/settings` - Account and security settings

### Admin
- `/admin` - Platform analytics and management

## 🚀 Deployment

### Important production requirements

The included SQLite database is for local development only. Vercel functions use an ephemeral filesystem, so production deployments must provide a managed PostgreSQL database and set `DATABASE_URL` in Vercel. Run `npm run db:migrate` against that database before serving authenticated features. Do not commit `.env` or seed credentials.

The application supports English and Nepali through the shared i18n provider. The language preference is detected from the browser and persisted in local storage and a cookie.

### Vercel (Frontend)
1. Push code to GitHub
2. Import project in Vercel
3. Configure environment variables
4. Deploy

### Supabase (Database)
1. Create a Supabase project
2. Get the PostgreSQL connection string
3. Set as `DATABASE_URL` in Vercel
4. Run migrations

### Environment Variables
```env
DATABASE_URL=postgresql://...
NEXTAUTH_URL=https://your-app.vercel.app
NEXTAUTH_SECRET=your-secret
GOOGLE_CLIENT_ID=...
GOOGLE_CLIENT_SECRET=...
OPENAI_API_KEY=...
```

## 📊 Performance

- **Lighthouse 95+** target
- Lazy loading for below-fold content
- Image optimization with Next.js
- Code splitting with dynamic imports
- Caching with Next.js built-in

## ♿ Accessibility

- WCAG 2.1 AA compliant
- Keyboard navigation support
- Screen reader labels
- High contrast mode support
- Large touch targets
- Responsive typography

## 📄 License

MIT License - see LICENSE file

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to the branch
5. Open a Pull Request

## 📞 Support

- **Email**: support@cybershieldnepal.com
- **Nepal Police Cyber Bureau**: https://cyberbureau.nepalpolice.gov.np
- **Hello Sarkar**: https://hellosarkar.gov.np

---

**Made with ❤️ for Nepal** 🇳🇵
=======
# hackafest2026
This is a repository that includes all the code and web application developed by BoTek through 6 Hours Vibe-coding during Hackafest 2026 at BIC Biratnagar. 
>>>>>>> c98c52ca23a1f25b1b4b30dfbf952506e07ede3b
