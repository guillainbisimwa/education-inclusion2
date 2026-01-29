# YCPD Website - Netlify Deployment Guide

**Date:** January 15, 2026  
**Project:** Youth Center for Peace and Development Website

---

## 🚀 Quick Deployment Steps

### Option 1: Deploy via Netlify CLI (Fastest)

#### Step 1: Install Netlify CLI
```bash
npm install -g netlify-cli
```

#### Step 2: Login to Netlify
```bash
netlify login
```
This will open your browser to authenticate.

#### Step 3: Build Your Project
```bash
cd /Users/mac/Desktop/react/ycpd
npm run build
```

#### Step 4: Deploy
```bash
# Deploy for testing (draft URL)
netlify deploy

# When ready, deploy to production
netlify deploy --prod
```

Follow the prompts:
- **Create & configure a new site**: Yes
- **Team**: Select your team
- **Site name**: `ycpd` (or your preferred name)
- **Publish directory**: `dist`

---

### Option 2: Deploy via Netlify Web Interface (Recommended for First Time)

#### Step 1: Create Netlify Account
1. Go to https://www.netlify.com/
2. Sign up (free account)
3. Use GitHub, GitLab, or Email to sign up

#### Step 2: Prepare Your Code

##### A. Push to GitHub (Recommended)
```bash
cd /Users/mac/Desktop/react/ycpd

# Initialize git (if not already done)
git init

# Add all files
git add .

# Commit
git commit -m "Ready for Netlify deployment"

# Create a new repository on GitHub, then:
git remote add origin https://github.com/YOUR_USERNAME/ycpd.git
git branch -M main
git push -u origin main
```

##### B. Or Build Locally and Upload
```bash
# Build the project
npm run build

# This creates a 'dist' folder
```

#### Step 3: Deploy on Netlify

##### If Using GitHub:
1. Log in to Netlify
2. Click **"Add new site"** → **"Import an existing project"**
3. Choose **GitHub**
4. Select your `ycpd` repository
5. Configure build settings:
   - **Build command**: `npm run build`
   - **Publish directory**: `dist`
   - **Node version**: 18
6. Click **"Deploy site"**

##### If Uploading Manually:
1. Log in to Netlify
2. Drag and drop the `dist` folder to Netlify dashboard
3. Done! Your site is live

---

## ⚙️ Build Settings Reference

If asked during setup, use these settings:

```
Base directory:       (leave empty)
Build command:        npm run build
Publish directory:    dist
Functions directory:  (leave empty)
```

**Environment Variables:**
- Node version: 18

---

## 🌐 Custom Domain Setup

### After Initial Deployment:

#### Option A: Netlify Subdomain (Free)
Your site will be at: `https://your-site-name.netlify.app`

To customize:
1. Go to **Site settings** → **Domain management**
2. Click **"Change site name"**
3. Enter: `ycpd` (if available)
4. Your URL becomes: `https://ycpd.netlify.app`

#### Option B: Custom Domain (Recommended)
1. Purchase a domain (recommended: `ycpd.org`)
2. In Netlify: **Site settings** → **Domain management**
3. Click **"Add custom domain"**
4. Enter your domain: `www.ycpd.org`
5. Follow DNS configuration instructions:

**DNS Records to Add:**
```
Type: A
Name: @
Value: 75.2.60.5

Type: CNAME
Name: www
Value: your-site-name.netlify.app
```

6. SSL certificate will be auto-generated (free)

---

## 📋 Pre-Deployment Checklist

Before deploying, make sure:

### Content Checklist:
- [ ] **Logo replaced** with official YCPD logo (logo3.png)
- [ ] **Social media links** added (Facebook, Twitter, LinkedIn)
- [ ] **Contact form** tested (or backend configured)
- [ ] **Countdown date** is correct (currently March 31, 2026)
- [ ] **Text content** proofread
- [ ] **Copyright year** is correct (2026)

### Technical Checklist:
- [ ] **Build succeeds** locally: `npm run build`
- [ ] **No errors** in build output
- [ ] **Preview works**: `npm run preview`
- [ ] **Mobile responsive** tested
- [ ] **All images** load correctly
- [ ] **Contact sidebar** opens properly
- [ ] **Newsletter modal** works

### Files to Review:
- [ ] `index.html` - Meta tags correct
- [ ] `src/pages/Home11.jsx` - Content accurate
- [ ] `src/elements/SideBox.jsx` - Contact info correct
- [ ] `README.md` - Updated documentation

---

## 🧪 Testing Your Build Locally

Before deploying to Netlify, test the production build:

```bash
# Build the project
npm run build

# Preview the build
npm run preview
```

Visit: http://localhost:4173/

Test everything:
- ✅ Background image loads
- ✅ Rain effects work
- ✅ Countdown timer runs
- ✅ Buttons are clickable
- ✅ Contact sidebar opens
- ✅ Newsletter modal opens
- ✅ Images display correctly
- ✅ Mobile view looks good

---

## 🔧 Troubleshooting

### Build Fails on Netlify

**Error: "Command failed with exit code 1"**
```bash
# Solution: Check your build locally first
npm run build

# If it fails, fix errors and commit:
git add .
git commit -m "Fix build errors"
git push
```

**Error: "Module not found"**
```bash
# Solution: Ensure all dependencies are in package.json
npm install
git add package.json package-lock.json
git commit -m "Update dependencies"
git push
```

### Site Deployed but Blank Page

**Check:**
1. Browser console for errors (F12)
2. Netlify deploy logs
3. Build output for warnings

**Common Fix:**
- Ensure `dist` is the publish directory
- Check `netlify.toml` configuration
- Verify all imports use correct paths

### Images Not Loading

**Fix:** Ensure images are in `src/assets/` or `public/`
- Images in `src/assets/` → Import them
- Images in `public/` → Reference with `/filename.png`

---

## 📊 Monitoring Your Site

### After Deployment:

#### Netlify Analytics (Optional - Paid)
- Track visitors
- See popular pages
- Monitor bandwidth

#### Google Analytics (Free)
1. Create Google Analytics account
2. Get tracking ID
3. Add to `index.html`:
```html
<!-- Google Analytics -->
<script async src="https://www.googletagmanager.com/gtag/js?id=GA_MEASUREMENT_ID"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'GA_MEASUREMENT_ID');
</script>
```

---

## 🔄 Continuous Deployment

### Automatic Deployments:

Once connected to GitHub:
1. Make changes locally
2. Commit and push:
```bash
git add .
git commit -m "Update website content"
git push
```
3. Netlify automatically rebuilds and deploys! 🎉

**Build Status:**
- Check at: https://app.netlify.com/sites/your-site-name/deploys
- Builds typically take 1-3 minutes
- You'll get email notifications

---

## 💰 Pricing

### Netlify Free Tier Includes:
- ✅ Unlimited personal & commercial sites
- ✅ 100 GB bandwidth/month
- ✅ Automatic HTTPS/SSL
- ✅ Continuous deployment
- ✅ Custom domains
- ✅ Build minutes: 300/month

**Perfect for your YCPD coming soon page!**

### Upgrade Only If You Need:
- More bandwidth (heavy traffic)
- Team collaboration features
- Advanced build settings
- Priority support

---

## 📧 Post-Deployment

### Share Your Site:

1. **Get Your URL**: `https://ycpd.netlify.app`

2. **Test Everything Again**:
   - [ ] Visit site on desktop
   - [ ] Visit site on mobile
   - [ ] Test contact form
   - [ ] Test newsletter signup
   - [ ] Verify countdown timer
   - [ ] Check social media links

3. **Announce Launch**:
   - Email to YCPD team
   - Share on social media
   - Update email signatures
   - Add to business cards

4. **Monitor**:
   - Check Netlify dashboard daily
   - Review any error reports
   - Monitor contact form submissions

---

## 🔐 Security

### Netlify Provides:

- ✅ **Free SSL Certificate** (HTTPS)
- ✅ **DDoS Protection**
- ✅ **Security Headers** (configured in netlify.toml)
- ✅ **CDN Distribution** (fast global delivery)

### Additional Security:

Add to `netlify.toml` (already included):
```toml
[[headers]]
  for = "/*"
  [headers.values]
    X-Frame-Options = "DENY"
    X-XSS-Protection = "1; mode=block"
    X-Content-Type-Options = "nosniff"
```

---

## 📱 Mobile Optimization

Your site is already responsive, but verify:

1. **Mobile Preview in Netlify**:
   - Use Netlify's preview feature
   - Test on actual devices

2. **Performance**:
   - Check at: https://pagespeed.web.dev/
   - Aim for 90+ score

3. **Common Issues**:
   - Images too large → Optimize before upload
   - Fonts slow to load → Already using Google Fonts
   - Background image → Currently using bg1.png

---

## 🎯 Next Steps After Deployment

### Week 1:
- [ ] Monitor site performance
- [ ] Check analytics
- [ ] Gather team feedback
- [ ] Test from different locations

### Week 2:
- [ ] Optimize based on feedback
- [ ] Set up Google Analytics
- [ ] Configure contact form backend
- [ ] Test social media sharing

### Month 1:
- [ ] Review visitor statistics
- [ ] Plan full website launch
- [ ] Begin content development
- [ ] Document any issues

---

## 📞 Support Resources

### Netlify Resources:
- Documentation: https://docs.netlify.com/
- Community Forum: https://answers.netlify.com/
- Status: https://www.netlifystatus.com/
- Support: support@netlify.com

### YCPD Project:
- Project Location: `/Users/mac/Desktop/react/ycpd`
- Documentation: See `README.md`
- Implementation Guide: See `YCPD_IMPLEMENTATION_GUIDE.md`

---

## ✅ Deployment Command Summary

```bash
# 1. Navigate to project
cd /Users/mac/Desktop/react/ycpd

# 2. Install dependencies (if needed)
npm install

# 3. Test build locally
npm run build
npm run preview

# 4. Deploy to Netlify
netlify deploy --prod

# Or push to GitHub for automatic deployment
git add .
git commit -m "Deploy to Netlify"
git push
```

---

## 🎉 Success Checklist

After deployment, you should have:

- ✅ Live website at: `https://ycpd.netlify.app` (or your custom domain)
- ✅ HTTPS/SSL enabled automatically
- ✅ Automatic deployments on git push
- ✅ CDN distribution for fast loading
- ✅ Professional coming soon page
- ✅ YCPD branding and mission visible
- ✅ Contact form accessible
- ✅ Newsletter signup working
- ✅ Countdown to launch date

---

**Congratulations! Your YCPD website will be live on Netlify! 🚀**

---

**Created:** January 15, 2026  
**Version:** 1.0  
**Status:** Ready for Deployment

For questions or issues, refer to the main documentation or Netlify support.
