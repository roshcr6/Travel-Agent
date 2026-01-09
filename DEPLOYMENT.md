# 🔐 Security & Performance Checklist

Use this checklist before deploying to production:

## 🔒 Security

- [ ] **Environment Variables**
  - [ ] `.env.local` is in `.gitignore` (✅ Already configured)
  - [ ] API keys are never committed to Git
  - [ ] Production keys are different from development

- [ ] **Rate Limiting**
  - [ ] Configured in `.env.local`
  - [ ] Tested with multiple rapid requests
  - [ ] Error messages don't leak sensitive info

- [ ] **Input Validation**
  - [ ] All user inputs are sanitized (✅ Implemented)
  - [ ] XSS protection enabled (✅ Implemented)
  - [ ] Maximum input length enforced (✅ 5000 chars)

- [ ] **Headers**
  - [ ] Security headers configured (✅ In next.config.js)
  - [ ] CORS properly set up
  - [ ] CSP headers reviewed

- [ ] **Dependencies**
  - [ ] Run `npm audit` to check vulnerabilities
  - [ ] Keep packages up to date
  - [ ] Remove unused dependencies

## ⚡ Performance

- [ ] **Build Optimization**
  - [ ] Run `npm run build` successfully
  - [ ] Check bundle size (should be < 500KB)
  - [ ] Enable compression (✅ Already enabled)

- [ ] **Images**
  - [ ] Use Next.js Image component
  - [ ] Enable AVIF/WebP (✅ Configured)
  - [ ] Lazy loading enabled

- [ ] **Code Splitting**
  - [ ] Dynamic imports for heavy components
  - [ ] Route-based splitting (✅ Automatic)

- [ ] **Caching**
  - [ ] Static assets cached
  - [ ] API responses cached appropriately

- [ ] **3D Performance**
  - [ ] Test on low-end devices
  - [ ] Fallback for no WebGL support
  - [ ] Reduce poly count if needed

## 🌐 Deployment

- [ ] **Environment Setup**
  - [ ] Production `.env` variables set
  - [ ] `NODE_ENV=production`
  - [ ] Correct API URLs

- [ ] **Domain & SSL**
  - [ ] Custom domain configured
  - [ ] SSL certificate active (✅ Automatic on Vercel)
  - [ ] HTTPS redirect enabled

- [ ] **Monitoring**
  - [ ] Error tracking (consider Sentry)
  - [ ] Performance monitoring
  - [ ] API usage tracking

- [ ] **Testing**
  - [ ] Test on multiple browsers
  - [ ] Mobile responsiveness verified
  - [ ] Dark mode works correctly

## 📊 Pre-Launch Tests

```bash
# 1. Type checking
npm run type-check

# 2. Build test
npm run build

# 3. Production preview
npm run start

# 4. Dependency audit
npm audit

# 5. Bundle analysis (optional)
npm install -g @next/bundle-analyzer
ANALYZE=true npm run build
```

## 🚀 Deployment Commands

### Vercel
```bash
vercel --prod
```

### Netlify
```bash
netlify deploy --prod
```

### Railway
```bash
railway up
```

## 📈 Post-Deployment

- [ ] Test live URL thoroughly
- [ ] Monitor error logs
- [ ] Check API costs (OpenAI/Anthropic)
- [ ] Set up alerts for downtime
- [ ] Share with users and collect feedback

---

**Last updated:** January 9, 2026
