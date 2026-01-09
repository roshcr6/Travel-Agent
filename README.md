# 🌍 TripStruct AI

> Transform chaotic travel notes into structured, intelligent action plans. Anywhere. Instantly.

![Version](https://img.shields.io/badge/version-1.0.0-blue)
![License](https://img.shields.io/badge/license-MIT-green)
![TypeScript](https://img.shields.io/badge/TypeScript-5.3-blue)
![Next.js](https://img.shields.io/badge/Next.js-14.2-black)

## 🎯 What is TripStruct AI?

TripStruct AI is an **intelligent travel planning assistant** that converts messy, unstructured travel notes into organized, prioritized, phase-based travel plans with stunning visual feedback.

### Key Features

✨ **Universal Intelligence** - Works for any destination worldwide  
🎯 **Focus Mode** - Filter tasks to show only what matters now  
📊 **Phase-Aware** - Auto-organizes by travel timeline  
🌐 **3D Visual Feedback** - Interactive globe reflects trip phase  
🔒 **Production-Ready** - Built with security and performance in mind  

---

## 🚀 Quick Start

### Prerequisites

- **Node.js** 18.17.0 or higher
- **npm** or **yarn** or **pnpm**
- **OpenAI API Key** or **Anthropic API Key**

### Installation

1. **Clone or navigate to project directory**

```bash
cd "c:\Users\roshi\OneDrive\Desktop\Hackathons\nothing"
```

2. **Install dependencies**

```bash
npm install
```

3. **Configure environment variables**

Create a `.env.local` file in the root directory:

```env
# Required: Choose ONE AI provider
OPENAI_API_KEY=sk-your-openai-key-here
# OR
# ANTHROPIC_API_KEY=sk-ant-your-anthropic-key-here

# Optional enhancements
UNSPLASH_ACCESS_KEY=your-unsplash-key-here
GOOGLE_PLACES_API_KEY=your-google-places-key-here

# Rate limiting (optional)
RATE_LIMIT_MAX_REQUESTS=10
RATE_LIMIT_WINDOW_MS=60000

# Environment
NODE_ENV=development
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

4. **Run development server**

```bash
npm run dev
```

5. **Open your browser**

Navigate to [http://localhost:3000](http://localhost:3000)

---

## 🛠️ Technology Stack

### Frontend
- **Next.js 14.2** - React framework with App Router
- **React 18.3** - UI library
- **TypeScript 5.3** - Type safety
- **Tailwind CSS 3.4** - Styling
- **Framer Motion 11** - Animations
- **Three.js + React Three Fiber** - 3D graphics
- **Lucide React** - Icons

### Backend
- **Next.js API Routes** - Serverless functions
- **OpenAI GPT-4o** - AI intelligence
- **Zod** - Schema validation
- **Rate limiting** - Built-in protection

### Performance & Security
- **Compression** enabled
- **Security headers** configured

### Design System
- **Apple/Porsche-inspired UI** - Premium aesthetics
- **8pt Grid System** - Consistent spacing
- **Glass morphism** - Modern depth effects
- **SF Pro Display** font family
- **60+ Premium animations** - Smooth interactions

---

## 🎨 UI/UX Documentation

TripStruct AI features a comprehensive, production-ready design system inspired by Apple and Porsche.

### Quick Start Guides
- 📖 **[UI Toolkit](./UI-TOOLKIT.md)** - Complete design system reference
- 🚀 **[Design Guide](./DESIGN-GUIDE.md)** - Copy-paste patterns & examples
- 🎯 **[Component Library](./src/components/ui/)** - Pre-built React components

### Component Library

All components are located in `src/components/ui/`:

```jsx
// Buttons with variants
import Button from '@/components/ui/Button';
<Button variant="primary" size="lg" icon={<Icon />}>
  Click Me
</Button>

// Premium inputs with icons & validation
import Input from '@/components/ui/Input';
<Input label="Destination" icon={<MapPinIcon />} />

// Glass morphism cards
import Card from '@/components/ui/Card';
<Card hover glass className="p-8">Content</Card>

// Status badges
import Badge from '@/components/ui/Badge';
<Badge variant="success">High Priority</Badge>

// 16+ SVG icons
import { AirplaneIcon, GlobeIcon } from '@/components/ui/Icons';

// Loading states
import { LoadingSpinner, CardSkeleton } from '@/components/ui/Loading';

// Toast notifications
import { useToast } from '@/components/ui/Toast';

// Modals
import Modal from '@/components/ui/Modal';
```

### Design Features

#### 🎭 Premium Effects
- **Glass Morphism** - Frosted glass overlays with backdrop blur
- **Glow Effects** - Subtle shadows for accent elements
- **Grid Backgrounds** - Subtle dot/line patterns
- **Gradient Text** - Smooth color transitions

#### ✨ Animations
- Fade in/out transitions
- Slide up/down/right
- Scale animations
- Hover lift effects
- Loading skeletons
- Pulse & shimmer effects

#### 📱 Responsive Design
- Mobile-first approach
- Breakpoints: sm (640px), md (768px), lg (1024px), xl (1280px)
- Touch-friendly targets (minimum 44x44px)
- Optimized for all screen sizes

#### ♿ Accessibility
- WCAG AA compliant
- Keyboard navigation
- Focus visible states
- Screen reader support
- Color contrast ratios > 4.5:1

### Color Palette

```css
/* Primary Colors */
--premium-black: #000000
--premium-gray-800: #1c1c1e
--premium-light: #f5f5f7
--premium-accent: #0071e3

/* Status Colors */
--premium-success: #30d158
--premium-warning: #ff9f0a
--premium-error: #ff453a

/* Porsche Accents */
--porsche-red: #d5001c
--porsche-gold: #d4af37
```

### Typography

- **Font Family**: -apple-system, SF Pro Display, Inter
- **Weights**: 300-900
- **Scale**: 12px - 64px (responsive)
- **Letter Spacing**: -0.02em for headings
- **Line Height**: 1.6 for body, 1.2 for headings

### Performance & Security
- **Compression** enabled
- **Security headers** configured
- **GPU-accelerated animations** (transform, opacity only)
- **Lazy loading** for images
- **Debounced inputs**
- **Input sanitization** implemented
- **Rate limiting** per IP
- **HTTPS** ready
- **Image optimization** (AVIF/WebP)

---

## 📋 Required APIs

### 1. AI Provider (Required - Choose ONE)

#### Option A: OpenAI (Recommended)
- **Get Key:** https://platform.openai.com/api-keys
- **Model:** GPT-4o
- **Cost:** ~$0.01-0.03 per travel plan
- **Rate Limit:** 500 RPM (tier 1)

#### Option B: Anthropic
- **Get Key:** https://console.anthropic.com
- **Model:** Claude 3.5 Sonnet
- **Cost:** ~$0.015-0.04 per travel plan
- **Rate Limit:** 50 RPM (free tier)

### 2. Optional Enhancements

#### Unsplash (Destination Images)
- **Get Key:** https://unsplash.com/developers
- **Free Tier:** 50 requests/hour
- **Use Case:** Display destination photos

#### Google Places (Location Validation)
- **Get Key:** https://console.cloud.google.com
- **Free Credit:** $200 monthly
- **Use Case:** Validate destination names

---

## 🎨 Design Philosophy

TripStruct AI's UI/UX is inspired by **Apple** and **Porsche** design principles:

- **Minimalism** - Clean, uncluttered interfaces
- **Generous Spacing** - Breathing room for content
- **Premium Materials** - Glass morphism, smooth gradients
- **Micro-interactions** - Delightful hover states and transitions
- **Typography** - SF Pro Display with precise letter spacing
- **Performance** - 60fps animations, optimized renders

---

## 🏗️ Project Structure

```
tripstruct-ai/
├── app/
│   ├── api/
│   │   └── generate/
│   │       └── route.ts          # Main API endpoint
│   ├── globals.css               # Premium global styles
│   ├── layout.tsx                # Root layout
│   └── page.tsx                  # Home page
├── components/
│   ├── Header.tsx                # Navigation
│   ├── TravelGlobe.tsx           # 3D globe visualization
│   ├── InputSection.tsx          # Travel notes input
│   └── ResultsSection.tsx        # Structured plan display
├── lib/
│   ├── ai.ts                     # OpenAI integration
│   ├── prompts.ts                # Master prompt architecture
│   ├── rateLimit.ts              # Rate limiting logic
│   ├── validation.ts             # Zod schemas
│   └── utils.ts                  # Utilities
├── types/
│   └── index.ts                  # TypeScript definitions
├── public/                       # Static assets
├── .env.example                  # Environment template
├── next.config.js                # Next.js configuration
├── tailwind.config.ts            # Tailwind configuration
├── tsconfig.json                 # TypeScript configuration
└── package.json                  # Dependencies
```

---

## 🧠 AI Prompt Architecture

TripStruct AI uses a sophisticated **9-stage prompt system**:

1. **System Prompt** - Sets AI role and behavior
2. **Input Cleanup** - Normalizes messy notes
3. **Context Inference** - Detects destination and trip type
4. **Phase Classification** - Organizes by travel timeline
5. **Priority Assignment** - Determines task urgency
6. **Location Context** - Adds relevant travel notes
7. **Focus Mode** - Filters to high-priority only
8. **Output Formatting** - Structures for UI consumption
9. **Visual State Mapping** - Sets 3D globe appearance

**See:** [lib/prompts.ts](lib/prompts.ts) for complete implementation

---

## 🚀 Deployment

### Deploy to Vercel (Recommended)

1. **Install Vercel CLI**

```bash
npm install -g vercel
```

2. **Deploy**

```bash
vercel
```

3. **Add environment variables**

In Vercel dashboard:
- Go to Settings → Environment Variables
- Add your `OPENAI_API_KEY`
- Add other optional keys

4. **Deploy to production**

```bash
vercel --prod
```

### Deploy to Other Platforms

- **Netlify:** Connect GitHub repo, add env vars
- **Railway:** `railway up`, configure environment
- **AWS Amplify:** Connect repo, set env variables

---

## 🔒 Security Features

- **Rate Limiting** - 10 requests per minute per IP (configurable)
- **Input Sanitization** - XSS protection
- **Security Headers** - HSTS, CSP, X-Frame-Options
- **HTTPS Enforcement** - In production
- **No Client Secrets** - API keys server-side only
- **Zod Validation** - All inputs validated

---

## ⚡ Performance Optimizations

- **Code Splitting** - Automatic via Next.js
- **Image Optimization** - AVIF/WebP with lazy loading
- **Compression** - Gzip/Brotli enabled
- **Minification** - SWC compiler
- **CDN Ready** - Static assets optimized
- **Efficient Rendering** - React 18 concurrent features
- **3D Optimization** - Three.js with hardware acceleration

---

## 📊 Example Usage

### Input (Messy Notes):
```
need to book tokyo flight next week
pack winter clothes
currency exchange
hotel checkout 10am
visit shibuya crossing
try ramen at ichiran
jr pass
```

### Output (Structured Plan):
```json
{
  "destinationContext": {
    "destination": "Tokyo, Japan",
    "tripType": "International",
    "confidence": "High"
  },
  "phases": {
    "beforeDeparture": [
      "Book Tokyo flight",
      "Exchange currency (JPY)",
      "Purchase JR Pass"
    ],
    "transit": [
      "Hotel checkout at 10am"
    ],
    "duringStay": [
      "Visit Shibuya Crossing",
      "Try ramen at Ichiran"
    ]
  },
  "visualState": "PRE_DEPARTURE"
}
```

---

## 🐛 Troubleshooting

### Issue: Build fails with TypeScript errors
**Solution:** Run `npm run type-check` to identify issues

### Issue: API returns 429 (Rate Limit)
**Solution:** Wait 60 seconds or adjust `RATE_LIMIT_MAX_REQUESTS`

### Issue: 3D globe not rendering
**Solution:** Check browser WebGL support, disable ad blockers

### Issue: OpenAI API errors
**Solution:** Verify API key, check account credits

---

## 📄 License

MIT License - See [LICENSE](LICENSE) file

---

## 🙏 Acknowledgments

- **Design Inspiration:** Apple, Porsche
- **3D Graphics:** Three.js, React Three Fiber
- **AI:** OpenAI GPT-4o
- **Icons:** Lucide React

---

## 📞 Support

For issues or questions:
- Open a GitHub issue
- Email: support@tripstruct.ai (placeholder)

---

**Built with ❤️ for travelers worldwide**

🌍 TripStruct AI - Make every trip structured.
