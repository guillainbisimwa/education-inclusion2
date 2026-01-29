# 🚀 DEPLOY YCPD WEBSITE TO NETLIFY - QUICK START

**Ready to deploy in 5 minutes!**

---

## ⚡ FASTEST METHOD - Netlify Drop

### Step 1: Build Your Project
```bash
cd /Users/mac/Desktop/react/ycpd
npm run build
```

This creates a `dist` folder with your website.

### Step 2: Deploy
1. Go to **https://app.netlify.com/drop**
2. **Drag and drop** the `dist` folder
3. **Done!** ✅ Your site is live!

**Your URL:** `https://random-name.netlify.app`

To customize the URL:
- Go to **Site settings** → **Change site name** → Enter `ycpd`
- New URL: `https://ycpd.netlify.app`

---

## 🔥 RECOMMENDED METHOD - Connect GitHub

### Why?
- Automatic deployments when you make changes
- Version control
- Easier team collaboration

### Step 1: Push to GitHub

```bash
cd /Users/mac/Desktop/react/ycpd

# If you haven't pushed to GitHub yet:
# 1. Create a new repository on GitHub called "ycpd"
# 2. Then run these commands:

git remote add origin https://github.com/YOUR_USERNAME/ycpd.git
git branch -M main
git push -u origin main
```

### Step 2: Deploy on Netlify

1. **Go to:** https://app.netlify.com/
2. **Click:** "Add new site" → "Import an existing project"
3. **Choose:** GitHub
4. **Select:** Your `ycpd` repository
5. **Build settings:**
   - Build command: `npm run build`
   - Publish directory: `dist`
6. **Click:** "Deploy site"

**Done!** Netlify will build and deploy your site automatically.

---

## 🎯 Before You Deploy - Quick Check

```bash
# Make sure everything works locally first
cd /Users/mac/Desktop/react/ycpd

# Install dependencies
npm install

# Test the build
npm run build

# Preview it
npm run preview
```

Visit http://localhost:4173/ to see how it will look live.

If everything looks good, proceed to deploy!

---

## ⚙️ What Happens During Deployment

1. ✅ Netlify installs dependencies (`npm install`)
2. ✅ Builds your project (`npm run build`)
3. ✅ Deploys the `dist` folder
4. ✅ Generates free SSL certificate (HTTPS)
5. ✅ Gives you a live URL

**Time:** ~2-3 minutes

---

## 🌐 After Deployment

### Your site will be at:
- **Netlify URL:** `https://your-site-name.netlify.app`
- **Custom Domain:** (optional) Configure in Netlify settings

### What Works:
- ✅ Background image (displacement camp)
- ✅ Rain particle effects
- ✅ Countdown timer to March 31, 2026
- ✅ YCPD branding and mission
- ✅ Subscribe Now button (newsletter modal)
- ✅ Social media icons
- ✅ Responsive design (mobile-friendly)

### What to Update After:
- [ ] **Logo**: Replace logo3.png with YCPD logo
- [ ] **Social Media**: Add real URLs (currently "#")
- [ ] **Contact Form**: Configure backend (EmailJS/Formspree)

---

## 📱 Share Your Site

Once deployed, share:
- With YCPD leadership team
- On social media
- In email signatures
- With partners and donors

**Example announcement:**
> "Excited to announce our new website is coming soon! Visit https://ycpd.netlify.app to stay updated on YCPD's work promoting peace and development in Nord-Kivu and Sud-Kivu. #YCPD #PeaceBuilding #DRC"

---

## 🆘 Need Help?

### Build fails?
```bash
# Check for errors
npm run build

# If errors appear, read them and fix issues
# Common: missing dependencies, typos in code
```

### Site deployed but looks wrong?
- Clear browser cache (Ctrl+F5)
- Check Netlify deploy logs
- Verify `dist` folder exists after build

### Questions?
- Read: `NETLIFY_DEPLOYMENT.md` (full guide)
- Visit: https://docs.netlify.com/
- Forum: https://answers.netlify.com/

---

## 🎉 You're Ready!

Choose your method:
- **Quick & Easy**: Netlify Drop (drag `dist` folder)
- **Professional**: Connect GitHub (automatic deploys)

**Go deploy your YCPD website now!** 🚀

---

**Time needed:** 5-10 minutes  
**Cost:** FREE  
**Difficulty:** Easy ⭐

**Good luck with your deployment!** 🎊
