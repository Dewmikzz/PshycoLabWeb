# 🚀 Pshyco Lab - Final Deployment Guide

## Pre-Deployment Checklist

### ✅ Code Quality
- [x] Remove all console.log statements
- [x] Optimize images for web
- [x] Enable code splitting
- [x] Configure environment variables
- [x] Run linting

### ✅ Performance
- [x] Preloader optimized (lightweight Canvas)
- [x] Canvas geometry simplified for hero
- [x] Removed heavy blur effects
- [x] Pure CSS animations preferred
- [x] Image optimization enabled

### ✅ Contact Form
- [x] EmailJS configured
- [x] Environment variables set (.env.local)
- [x] Error handling implemented
- [x] Loading states added
- [x] Success message UI added

### ✅ SEO & Metadata
- [x] Meta tags configured
- [x] Favicon set
- [x] Open Graph tags
- [x] Sitemap ready

### ✅ Security
- [x] Environment variables not exposed
- [x] .gitignore configured correctly
- [x] No sensitive data in code

---

## Environment Variables Setup

### For Production, You Need:

**Create `.env.production.local`:**
```env
NEXT_PUBLIC_EMAILJS_SERVICE_ID=service_v4l6tvs
NEXT_PUBLIC_EMAILJS_TEMPLATE_ID=template_yud9lge
NEXT_PUBLIC_EMAILJS_PUBLIC_KEY=AjneFedlVe2bddzlK
```

---

## Build & Deployment Steps

### 1. Local Build Test
```bash
npm run build
npm start
# Test on http://localhost:3000
```

### 2. Verify Performance
- Page load time: < 3s target
- Contact form: Test sending an email
- Mobile responsiveness: Test on mobile devices
- Dark/Light mode toggle: Verify works on all pages

### 3. Deploy to Vercel (Recommended for Next.js)

**Option A: Using Vercel Dashboard**
1. Push code to GitHub
2. Go to https://vercel.com
3. Import your GitHub repo
4. Add environment variables in project settings
5. Click Deploy

**Option B: Using Vercel CLI**
```bash
npm i -g vercel
vercel
# Follow prompts, add environment variables when asked
```

### 4. Deploy to Other Hosting

**Netlify:**
```bash
npm run build
# Deploy the .next folder or use Netlify CLI
```

**Traditional Server (AWS, DigitalOcean, etc):**
```bash
npm run build
npm start
# Use PM2 to keep process running
npm install -g pm2
pm2 start "npm start" --name "pshycolab"
pm2 startup
pm2 save
```

---

## Production Optimization Checklist

### Performance Metrics to Monitor
- **First Contentful Paint (FCP)**: Target < 1.8s
- **Largest Contentful Paint (LCP)**: Target < 2.5s
- **Cumulative Layout Shift (CLS)**: Target < 0.1
- **Time to Interactive (TTI)**: Target < 3.5s

### Image Optimization
All images are automatically optimized by Next.js Image component.

### Bundle Size
```bash
npm run build
# Check size in .next/static folder
```

### Cache Strategy
- Static pages: 365 days
- API routes: 60 seconds
- Images: 365 days

---

## Post-Deployment

### 1. Monitoring
- Set up Vercel Analytics (built-in)
- Monitor error rates
- Track Core Web Vitals

### 2. Backup
- Keep GitHub repo updated
- Regular commits before any changes
- Document any custom configurations

### 3. Maintenance
- Update dependencies quarterly
  ```bash
  npm update
  npm audit fix
  ```
- Monitor EmailJS quota (200 emails/month free tier)
- Check for broken links
- Update content as needed

### 4. Domain Setup (if needed)
1. Purchase domain (Namecheap, GoDaddy, etc.)
2. Point DNS to your hosting provider
3. Set up SSL/TLS certificate (auto with Vercel)

---

## Email Quota Management

**EmailJS Free Tier Limits:**
- 200 emails/month
- 50 requests/hour

**Monitor:**
- Check dashboard at https://dashboard.emailjs.com/
- Implement rate limiting if needed
- Consider upgrade plan as business grows

---

## Troubleshooting Deployment

### Build Fails
```bash
# Clear cache and rebuild
rm -rf .next
npm run build
```

### Environment Variables Not Working
```bash
# Verify .env.local exists
# Restart dev server (npm run dev)
# For production: Set in hosting platform dashboard
```

### Images Not Loading
```bash
# Check public folder paths
# Verify Image src paths are correct
# Use relative paths: /image-name.png (not ./public/image-name.png)
```

### Performance Issues
1. Check Lighthouse score (Chrome DevTools)
2. Analyze bundle size: `npm run build`
3. Check network tab for large assets
4. Review Core Web Vitals

---

## Quick Deploy Commands

**Vercel (Recommended):**
```bash
git push origin main
# Auto-deploys, just add env vars in dashboard
```

**Local Production Test:**
```bash
npm run build && npm start
```

**Check Build Size:**
```bash
npm run build
# Output shows bundle analysis
```

---

## Contact Support

- **EmailJS Issues:** support@emailjs.com
- **Vercel Issues:** support.vercel.com
- **Next.js Issues:** github.com/vercel/next.js/issues

---

## Success Metrics

✅ **Website is launched and performing well when:**
1. Loads in < 3 seconds
2. All pages are responsive
3. Contact form sends emails successfully
4. Dark/Light mode toggle works
5. No console errors
6. Mobile experience is smooth
7. All links work correctly

🎉 **Congratulations on your new Pshyco Lab website!**
