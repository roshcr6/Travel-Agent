# 🚀 Complete Setup & Usage Guide

> Everything you need to get TripStruct AI running in 10 minutes

---

## 📋 Table of Contents

1. [Prerequisites](#prerequisites)
2. [Installation](#installation)
3. [Configuration](#configuration)
4. [Running the Project](#running-the-project)
5. [Using the UI Components](#using-the-ui-components)
6. [Customization](#customization)
7. [Deployment](#deployment)
8. [Troubleshooting](#troubleshooting)

---

## ✅ Prerequisites

### Required
- **Node.js** 18.17.0 or higher
  - Check version: `node --version`
  - Download: https://nodejs.org

- **Package Manager** (choose one):
  - npm (comes with Node.js)
  - yarn: `npm install -g yarn`
  - pnpm: `npm install -g pnpm`

- **AI API Key** (choose one):
  - **OpenAI** (Recommended): https://platform.openai.com/api-keys
  - **Anthropic**: https://console.anthropic.com

### Optional
- **Git** for version control
- **VS Code** with extensions:
  - Tailwind CSS IntelliSense
  - ESLint
  - Prettier
  - TypeScript

---

## 📦 Installation

### Step 1: Navigate to Project

```bash
cd "c:\Users\roshi\OneDrive\Desktop\Hackathons\nothing"
```

### Step 2: Install Dependencies

```bash
npm install
```

**What gets installed:**
- Next.js 14.2 (React framework)
- React 18.3 (UI library)
- TypeScript 5.3 (Type safety)
- Tailwind CSS 3.4 (Styling)
- Three.js + React Three Fiber (3D globe)
- Framer Motion (Animations)
- OpenAI SDK (AI integration)
- Lucide React (Icons)
- And more...

**Estimated time**: 2-3 minutes

---

## ⚙️ Configuration

### Step 1: Environment Variables

Copy the example file:

```bash
# Windows PowerShell
copy .env.example .env.local

# Mac/Linux
cp .env.example .env.local
```

### Step 2: Add Your API Keys

Open `.env.local` and add your API key:

```env
# REQUIRED: Choose ONE
OPENAI_API_KEY=sk-proj-your-actual-key-here

# OR
# ANTHROPIC_API_KEY=sk-ant-your-actual-key-here

# OPTIONAL: Enhanced features
UNSPLASH_ACCESS_KEY=your-unsplash-key
GOOGLE_PLACES_API_KEY=your-google-places-key

# Application settings (defaults are fine)
NODE_ENV=development
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

### Getting API Keys

#### OpenAI (Recommended)
1. Go to https://platform.openai.com/api-keys
2. Sign in or create account
3. Click "Create new secret key"
4. Copy key (starts with `sk-proj-...`)
5. Paste into `.env.local`

**Cost**: ~$0.01-0.03 per travel plan (GPT-4o)

#### Anthropic (Alternative)
1. Go to https://console.anthropic.com
2. Sign in or create account
3. Navigate to API Keys
4. Create new key
5. Copy key (starts with `sk-ant-...`)
6. Paste into `.env.local`

**Cost**: ~$0.015-0.04 per travel plan (Claude 3.5 Sonnet)

---

## 🏃 Running the Project

### Development Mode

```bash
npm run dev
```

**Output:**
```
▲ Next.js 14.2.0
- Local:        http://localhost:3000
- Network:      http://192.168.x.x:3000

✓ Ready in 2.5s
```

### Open in Browser

Navigate to: http://localhost:3000

You should see the TripStruct AI homepage with:
- Hero section with gradient text
- Grid background
- Interactive 3D globe
- Travel planning input

### Building for Production

```bash
npm run build
npm start
```

This creates an optimized production build.

---

## 🎨 Using the UI Components

### Quick Start Example

Create a new page: `app/example/page.tsx`

```tsx
import Button from '@/components/ui/Button';
import Card from '@/components/ui/Card';
import Input from '@/components/ui/Input';
import Badge from '@/components/ui/Badge';
import { AirplaneIcon, MapPinIcon } from '@/components/ui/Icons';

export default function ExamplePage() {
  return (
    <main className="min-h-screen bg-premium-black">
      {/* Hero Section */}
      <section className="grid-bg-large py-32">
        <div className="container-premium">
          <h1 className="text-6xl font-bold text-white text-center">
            <span className="text-gradient-accent">
              Beautiful UI
            </span>
          </h1>
        </div>
      </section>

      {/* Content Section */}
      <section className="section-spacing">
        <div className="container-premium max-w-4xl">
          {/* Card Example */}
          <Card hover glass className="p-8 mb-6">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-xl bg-premium-accent/10 flex items-center justify-center">
                <AirplaneIcon className="text-premium-accent" size={24} />
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-2">
                  <h3 className="text-xl font-semibold text-white">
                    Plan Your Trip
                  </h3>
                  <Badge variant="success">New</Badge>
                </div>
                <p className="text-premium-light-secondary mb-4">
                  AI-powered travel planning that works anywhere
                </p>
                
                {/* Input Example */}
                <Input
                  label="Destination"
                  placeholder="e.g., Tokyo, Japan"
                  icon={<MapPinIcon size={20} />}
                  className="mb-4"
                />
                
                {/* Button Example */}
                <Button 
                  variant="primary"
                  icon={<AirplaneIcon size={20} />}
                >
                  Start Planning
                </Button>
              </div>
            </div>
          </Card>

          {/* Grid of Cards */}
          <div className="grid md:grid-cols-3 gap-6">
            <Card className="p-6 text-center">
              <h4 className="text-lg font-semibold text-white mb-2">
                Universal
              </h4>
              <p className="text-sm text-premium-light-secondary">
                Works for any destination
              </p>
            </Card>
            
            <Card className="p-6 text-center">
              <h4 className="text-lg font-semibold text-white mb-2">
                Intelligent
              </h4>
              <p className="text-sm text-premium-light-secondary">
                AI-powered organization
              </p>
            </Card>
            
            <Card className="p-6 text-center">
              <h4 className="text-lg font-semibold text-white mb-2">
                Beautiful
              </h4>
              <p className="text-sm text-premium-light-secondary">
                Premium design
              </p>
            </Card>
          </div>
        </div>
      </section>
    </main>
  );
}
```

### View Your Page

Navigate to: http://localhost:3000/example

---

## 🎨 Customization

### Changing Colors

Edit `app/globals.css`:

```css
:root {
  /* Change primary accent */
  --premium-accent: #0071e3;  /* Change to your color */
  
  /* Change gold accent */
  --premium-gold: #d4af37;    /* Porsche gold */
  
  /* Or use Porsche red */
  --porsche-red: #d5001c;
}
```

### Changing Fonts

Edit `app/globals.css`:

```css
@import url('https://fonts.googleapis.com/css2?family=Your+Font:wght@400;500;600;700&display=swap');

body {
  font-family: 'Your Font', -apple-system, sans-serif;
}
```

### Customizing Components

Components are in `src/components/ui/`. Edit any file:

```tsx
// src/components/ui/Button.tsx
const variants = {
  primary: `
    bg-accent text-white    // Edit these styles
    hover:bg-accent-hover
  `,
  // Add new variant
  custom: `
    bg-gradient-to-r from-purple-500 to-pink-500
    text-white
  `,
};
```

---

## 🚀 Deployment

### Option 1: Vercel (Recommended - 2 minutes)

1. **Push to GitHub** (if not already):
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git remote add origin https://github.com/yourusername/tripstruct-ai.git
   git push -u origin main
   ```

2. **Deploy to Vercel**:
   - Go to https://vercel.com/new
   - Import your GitHub repository
   - Add environment variables (OpenAI key, etc.)
   - Click "Deploy"

3. **Done!** Your app is live at `https://tripstruct-ai.vercel.app`

### Option 2: Netlify

1. **Build the project**:
   ```bash
   npm run build
   ```

2. **Deploy**:
   - Go to https://app.netlify.com/drop
   - Drag and drop the `.next` folder
   - Add environment variables in Netlify dashboard

### Option 3: Railway

1. **Install Railway CLI**:
   ```bash
   npm install -g @railway/cli
   ```

2. **Deploy**:
   ```bash
   railway login
   railway init
   railway up
   ```

---

## 🔧 Troubleshooting

### Common Issues

#### 1. "Module not found" errors

**Solution**:
```bash
# Delete node_modules and reinstall
rm -rf node_modules
npm install
```

#### 2. "API key invalid" error

**Symptoms**: AI generation fails with 401 error

**Solution**:
- Check `.env.local` has correct key
- Key should start with `sk-proj-` (OpenAI) or `sk-ant-` (Anthropic)
- No spaces or quotes around key
- Restart dev server after changing `.env.local`

#### 3. TypeScript errors

**Solution**:
```bash
npm run type-check
```

Fix any TypeScript errors shown.

#### 4. Port 3000 already in use

**Solution**:
```bash
# Use different port
npm run dev -- -p 3001
```

Or kill the process using port 3000:
```bash
# Windows
netstat -ano | findstr :3000
taskkill /PID <PID> /F

# Mac/Linux
lsof -ti:3000 | xargs kill -9
```

#### 5. Styles not loading

**Solution**:
```bash
# Rebuild Tailwind CSS
npm run dev
```

If still not working:
```bash
# Clear Next.js cache
rm -rf .next
npm run dev
```

#### 6. Three.js/3D globe errors

**Symptoms**: Console errors about WebGL

**Solution**:
- Update graphics drivers
- Try different browser (Chrome recommended)
- Disable hardware acceleration (as last resort)

---

## 📱 Testing on Mobile

### Local Network Testing

1. **Find your local IP**:
   ```bash
   # Windows
   ipconfig
   
   # Mac/Linux
   ifconfig
   ```

2. **Access from mobile**:
   - Mobile must be on same WiFi
   - Navigate to: `http://192.168.x.x:3000`
   - Replace `192.168.x.x` with your IP

### Responsive Testing

Use browser DevTools:
1. Press `F12` (Chrome DevTools)
2. Click device toolbar icon
3. Select device (iPhone, iPad, etc.)
4. Test touch interactions

---

## 📚 Additional Resources

### Documentation
- 📖 [UI Toolkit](./UI-TOOLKIT.md) - Complete design system
- 🚀 [Design Guide](./DESIGN-GUIDE.md) - Copy-paste examples
- 🎨 [Assets Guide](./ASSETS.md) - Icons & resources
- 📊 [API Documentation](./API.md) - API endpoints
- 🎯 [Pitch Guide](./PITCH.md) - Presentation tips

### Learning Resources
- Next.js Docs: https://nextjs.org/docs
- Tailwind CSS: https://tailwindcss.com/docs
- TypeScript: https://www.typescriptlang.org/docs
- React Three Fiber: https://docs.pmnd.rs/react-three-fiber

### Community
- Next.js Discord: https://discord.gg/nextjs
- Tailwind Discord: https://discord.gg/tailwindcss

---

## 🏆 Quick Hackathon Checklist

### Before Demo
- [ ] `.env.local` configured with API keys
- [ ] `npm install` completed successfully
- [ ] `npm run dev` running without errors
- [ ] Test AI generation with sample input
- [ ] Test on mobile device
- [ ] Check all animations working
- [ ] Prepare backup plan (screenshots/video)

### During Demo
- [ ] Close unnecessary tabs/apps
- [ ] Disable notifications
- [ ] Have backup internet (mobile hotspot)
- [ ] Keep API key credits topped up
- [ ] Have localhost and deployed version ready

### Polish Points
- [ ] Loading states on all async operations
- [ ] Error messages for failed requests
- [ ] Success feedback (toasts) for actions
- [ ] Smooth transitions between states
- [ ] Mobile-responsive design tested

---

## 💡 Pro Tips

1. **Performance**: Keep DevTools open to monitor performance
2. **Debugging**: Use `console.log` liberally during development
3. **Git**: Commit frequently with descriptive messages
4. **Backup**: Keep `.env.local` backed up securely
5. **Testing**: Test with various travel note inputs

---

## 🆘 Need Help?

### Quick Fixes
1. Restart dev server: `Ctrl+C` then `npm run dev`
2. Clear cache: Delete `.next` folder
3. Reinstall: `rm -rf node_modules && npm install`
4. Check console: `F12` in browser for errors

### Contact & Support
- GitHub Issues: Create issue in repository
- Documentation: Check all `.md` files
- Community: Ask in hackathon Discord/Slack

---

**🚀 You're all set! Start building something amazing! 🎨**
