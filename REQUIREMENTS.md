# Project Requirements & Dependencies

## 📦 Core Dependencies

### Production Dependencies (Installed via package.json)

| Package | Version | Purpose |
|---------|---------|---------|
| next | ^14.2.0 | React framework |
| react | ^18.3.0 | UI library |
| react-dom | ^18.3.0 | React DOM renderer |
| @react-three/fiber | ^8.16.0 | React renderer for Three.js |
| @react-three/drei | ^9.105.0 | Three.js helpers |
| three | ^0.163.0 | 3D graphics |
| framer-motion | ^11.0.0 | Animation library |
| openai | ^4.28.0 | OpenAI SDK |
| cheerio | ^1.0.0-rc.12 | Web scraping (future) |
| axios | ^1.6.0 | HTTP client |
| clsx | ^2.1.0 | Classname utility |
| tailwind-merge | ^2.2.0 | Tailwind utils |
| zod | ^3.22.0 | Schema validation |
| react-hot-toast | ^2.4.1 | Toast notifications |
| lucide-react | ^0.356.0 | Icon library |

### Development Dependencies

| Package | Version | Purpose |
|---------|---------|---------|
| typescript | ^5.3.0 | Type safety |
| @types/node | ^20.11.0 | Node types |
| @types/react | ^18.2.0 | React types |
| @types/three | ^0.163.0 | Three.js types |
| tailwindcss | ^3.4.0 | CSS framework |
| postcss | ^8.4.0 | CSS processing |
| autoprefixer | ^10.4.0 | CSS vendor prefixes |
| eslint | ^8.56.0 | Code linting |
| eslint-config-next | ^14.2.0 | Next.js ESLint config |

---

## 🔑 Required APIs

### 1. OpenAI API (Primary - REQUIRED)

**Purpose:** AI-powered travel plan generation

**Get Key:** https://platform.openai.com/api-keys

**Setup:**
1. Create account at OpenAI
2. Add payment method (required for GPT-4)
3. Generate API key
4. Add to `.env.local` as `OPENAI_API_KEY`

**Pricing:**
- GPT-4o: $2.50 per 1M input tokens, $10 per 1M output tokens
- Average cost per travel plan: $0.01-0.03
- Estimated 1000 plans ≈ $15-30

**Rate Limits:**
- Free tier: 200 RPM (requests per minute)
- Tier 1 ($5+ spent): 500 RPM
- Tier 2 ($50+ spent): 5000 RPM

**Permissions Needed:**
- Read/Write access to Chat Completions API
- GPT-4 model access (enabled by default after payment)

---

### 2. Anthropic API (Alternative - OPTIONAL)

**Purpose:** Alternative AI provider (Claude)

**Get Key:** https://console.anthropic.com

**Setup:**
1. Sign up for Anthropic Console
2. Generate API key
3. Add to `.env.local` as `ANTHROPIC_API_KEY`

**Pricing:**
- Claude 3.5 Sonnet: $3 per 1M input tokens, $15 per 1M output tokens
- Average cost per plan: $0.015-0.04

**Rate Limits:**
- Free tier: 50 RPM
- Paid tier: 4000 RPM

---

### 3. Unsplash API (Optional Enhancement)

**Purpose:** Destination images for visual enhancement

**Get Key:** https://unsplash.com/developers

**Setup:**
1. Create Unsplash account
2. Register new application
3. Copy Access Key
4. Add to `.env.local` as `UNSPLASH_ACCESS_KEY`

**Pricing:**
- Free tier: 50 requests per hour
- Paid tier: Demo Plus (contact sales)

**Rate Limits:**
- 50 requests/hour (free)
- 5000 requests/hour (paid)

**Permissions:**
- Public read access only

---

### 4. Google Places API (Optional Enhancement)

**Purpose:** Location validation and autocomplete

**Get Key:** https://console.cloud.google.com

**Setup:**
1. Create Google Cloud project
2. Enable Places API
3. Create API credentials
4. Add billing (required, but $200 free credit/month)
5. Add to `.env.local` as `GOOGLE_PLACES_API_KEY`

**Pricing:**
- $17 per 1000 requests (Place Details)
- $200 free credit monthly (enough for ~11,000 requests)

**Rate Limits:**
- No specific limit, based on quota

**Permissions:**
- Places API enabled
- Billing account linked

---

## 🖥️ System Requirements

### Development Machine

**Minimum:**
- Node.js 18.17.0+
- 4GB RAM
- 2GB free disk space
- Modern browser with WebGL support

**Recommended:**
- Node.js 20.x
- 8GB+ RAM
- SSD with 5GB free space
- Chrome/Edge/Firefox latest

### Production Hosting

**Recommended Platforms:**
1. **Vercel** (Best for Next.js)
   - Zero config deployment
   - Automatic HTTPS
   - Edge functions
   - Free tier available

2. **Netlify**
   - Easy setup
   - Continuous deployment
   - Free tier available

3. **Railway**
   - Simple deployment
   - Database support
   - $5/month starter

4. **AWS Amplify**
   - Enterprise scale
   - Full AWS integration
   - Free tier: 1000 build minutes/month

---

## 🌐 Browser Support

**Fully Supported:**
- Chrome 90+
- Edge 90+
- Firefox 88+
- Safari 14+

**Partial Support (3D may be limited):**
- Mobile browsers (iOS Safari, Chrome Mobile)
- Older browsers (graceful degradation)

**Required Browser Features:**
- ES2020 support
- WebGL 2.0 (for 3D globe)
- CSS Grid & Flexbox
- Fetch API

---

## 📝 Environment Variables Guide

Create `.env.local` in project root:

```env
# ===========================
# REQUIRED (Choose ONE)
# ===========================
OPENAI_API_KEY=sk-proj-xxxxx
# OR
# ANTHROPIC_API_KEY=sk-ant-xxxxx

# ===========================
# OPTIONAL ENHANCEMENTS
# ===========================
UNSPLASH_ACCESS_KEY=your-unsplash-key
GOOGLE_PLACES_API_KEY=your-google-key

# ===========================
# SECURITY & RATE LIMITING
# ===========================
RATE_LIMIT_MAX_REQUESTS=10
RATE_LIMIT_WINDOW_MS=60000

# ===========================
# ENVIRONMENT
# ===========================
NODE_ENV=development
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

**Security Notes:**
- Never commit `.env.local` to Git (already in .gitignore)
- Use different keys for development and production
- Rotate keys if exposed
- Monitor API usage regularly

---

## 🚀 Installation Steps

1. **Install Node.js**
   ```bash
   # Download from: https://nodejs.org
   # Verify installation:
   node --version  # Should be 18.17.0+
   npm --version   # Should be 9.0.0+
   ```

2. **Clone/Navigate to Project**
   ```bash
   cd "c:\Users\roshi\OneDrive\Desktop\Hackathons\nothing"
   ```

3. **Install Dependencies**
   ```bash
   npm install
   ```

4. **Setup Environment**
   ```bash
   # Copy example file
   copy .env.example .env.local
   
   # Edit .env.local and add your API keys
   ```

5. **Run Development Server**
   ```bash
   npm run dev
   ```

6. **Open Browser**
   ```
   http://localhost:3000
   ```

---

## 💰 Cost Estimation

### Minimal Setup (OpenAI only)
- **Initial:** $0 (free API key)
- **Per 100 users:** ~$2-5 (assuming 1 plan per user)
- **Monthly (1000 users):** ~$20-50

### Full Setup (All APIs)
- **Initial:** $0 (all have free tiers)
- **Per 100 users:** ~$5-10
- **Monthly (1000 users):** ~$40-100

### Hosting Costs
- **Vercel Free:** $0/month (hobby projects)
- **Vercel Pro:** $20/month (commercial)
- **Netlify:** $0-19/month
- **Railway:** $5-20/month

**Total Estimated Monthly Cost for 1000 Active Users:**
- Budget: $20-30 (OpenAI + Vercel free)
- Standard: $60-100 (All APIs + paid hosting)
- Premium: $100-200 (High usage + enterprise hosting)

---

## ✅ Pre-Launch Checklist

- [ ] Node.js 18.17.0+ installed
- [ ] All dependencies installed (`npm install`)
- [ ] OpenAI API key obtained and added to `.env.local`
- [ ] Development server runs without errors
- [ ] Browser opens and shows homepage
- [ ] Test travel plan generation works
- [ ] All animations smooth (60fps)
- [ ] Mobile responsive design verified
- [ ] No console errors in browser
- [ ] Security headers configured
- [ ] Rate limiting tested

---

**Questions or Issues?**

See [SETUP.md](SETUP.md) for quick start guide or [README.md](README.md) for detailed documentation.
