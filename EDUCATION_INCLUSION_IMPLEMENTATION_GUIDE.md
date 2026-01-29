# education-inclusion Website Implementation Guide

## What Has Been Updated

### ✅ Completed Updates (January 15, 2026)

#### 1. **Brand Information**
- **Organization Name**: Updated to "Youth Center for Peace and Development (education-inclusion)"
- **Copyright**: Changed from generic template to "© 2026 education-inclusion - Youth Center for Peace and Development"
- **Mission Statement**: Added education-inclusion's vision and mission on landing pages

#### 2. **Contact Information**
Updated in Contact Sidebar (`SideBox.jsx`):
- **Email**: ycpdasbl@gmail.com
- **Phone 1**: +243 997 186 917
- **Phone 2**: +243 853 791 760
- **Location**: B.P. 55, Cyangugu, Rwanda
- **Working Areas**: Nord-Kivu & Sud-Kivu, DRC
- **Map**: Updated to show Cyangugu/Great Lakes region

#### 3. **Content Updates**
- **Home1.jsx** (Main Landing Page):
  - Updated title to education-inclusion name
  - Added mission statement
  - Updated copyright footer
  - Set countdown to March 31, 2026
  
- **Home2.jsx** (Alternative Landing Page):
  - Updated with education-inclusion branding
  - Added detailed mission description
  - Updated copyright footer
  - Synchronized countdown date

- **Newsletter Modal**:
  - Changed title to "Stay Connected with education-inclusion"
  - Updated description to reflect education-inclusion's work

#### 4. **Documentation**
- **README.md**: Comprehensive project documentation
- **This Guide**: Step-by-step implementation instructions

---

## Immediate Next Steps

### Step 1: Review and Test (Week 1)

#### A. Start the Development Server
```bash
cd /Users/mac/Desktop/react/ycpd
npm install
npm run dev
```

Then visit: http://localhost:5173/

#### B. Review All Pages
Visit these URLs to see different design variations:
- http://localhost:5173/ (Home1 - Main)
- http://localhost:5173/index-2 (Home2)
- http://localhost:5173/index-3 through /index-17 (Other variations)

**Choose your preferred design** for the coming soon page.

#### C. Test Interactive Features
- Click "Get In Touch" button → Check contact form
- Click "Subscribe Now" button → Check newsletter modal
- Click "View Map" → Check map display
- Test social media icons (currently placeholders)
- Test countdown timer

### Step 2: Replace Logo (Week 1)

#### Required Logo Files

You need to create/provide logo images in these formats:

**Primary Logo (Required)**
- `/src/assets/images/logo1.png` - Light version (for dark backgrounds)
- Recommended size: 250px × 80px (or maintain aspect ratio)
- Format: PNG with transparent background

**Theme Variations** (Optional but recommended)
- `/src/assets/images/logo2.png` through `logo11.png`
- Create variations that work with different theme colors
- Or use the same logo for all variations

#### How to Replace Logos
1. Prepare your logo files (PNG format, transparent background)
2. Replace the existing files in `/src/assets/images/`
3. Keep the same filenames OR update the imports in the page files

Example to update in `Home1.jsx`:
```jsx
import logo1 from "../assets/images/logo1.png";
```

### Step 3: Add Social Media Links (Week 1)

#### Current Status
Social media icons appear on all pages but link to "#" (nowhere).

#### What to Do
1. Create/verify your social media accounts:
   - Facebook page for education-inclusion
   - Twitter/X account
   - LinkedIn organization page
   - Instagram (optional)
   - YouTube channel (optional)

2. Update links in `Home1.jsx` and `Home2.jsx`:

**Find this code:**
```jsx
<li className="wow fadeInRight" data-wow-duration="1.5s" data-wow-delay="1.0s">
  <a className="fa fa-facebook" href="#"></a>
</li>
<li className="wow fadeInRight" data-wow-duration="1.5s" data-wow-delay="1.3s">
  <a className="fa fa-twitter" href="#"></a>
</li>
```

**Replace with:**
```jsx
<li className="wow fadeInRight" data-wow-duration="1.5s" data-wow-delay="1.0s">
  <a className="fa fa-facebook" href="https://facebook.com/YourPageName" target="_blank" rel="noopener noreferrer"></a>
</li>
<li className="wow fadeInRight" data-wow-duration="1.5s" data-wow-delay="1.3s">
  <a className="fa fa-twitter" href="https://twitter.com/YourHandle" target="_blank" rel="noopener noreferrer"></a>
</li>
```

**Repeat for all 17 Home pages** if you want consistency, or just update the page(s) you'll use.

### Step 4: Configure Contact Form Backend (Week 2)

#### Current Status
The contact form in `SideBox.jsx` currently submits to "/" (doesn't go anywhere).

#### Options to Make it Work

**Option A: EmailJS (Easiest - Free)**
1. Sign up at https://www.emailjs.com/
2. Create an email service
3. Install: `npm install @emailjs/browser`
4. Update `SideBox.jsx` form submission

**Option B: Formspree (Easy - Free tier available)**
1. Sign up at https://formspree.io/
2. Create a form
3. Update form action to Formspree endpoint

**Option C: Custom Backend**
1. Set up a Node.js/Express server
2. Configure email sending (using Nodemailer)
3. Deploy backend separately
4. Update form action to your API endpoint

**Option D: Google Forms (Simplest)**
1. Create a Google Form
2. Embed or link to it

**Recommendation**: Start with **EmailJS or Formspree** for quick implementation.

### Step 5: Update Countdown Date (Week 2)

#### Current Date
Set to March 31, 2026 at 23:59:59

#### To Change
Edit these files:
- `/src/pages/Home1.jsx` - Line ~15
- `/src/pages/Home2.jsx` - Line ~15
- Any other Home pages you're using

**Change this line:**
```javascript
let countDownDate = new Date("March 31, 2026 23:59:59").getTime();
```

**To your desired launch date:**
```javascript
let countDownDate = new Date("June 30, 2026 23:59:59").getTime();
```

---

## Medium-Term Tasks (Weeks 3-6)

### 1. Replace Gallery Images

**Location**: `/src/assets/images/gallery/`

**Current Content**: Template placeholder images

**What to Do**:
1. Collect photos from education-inclusion projects (with proper consent)
2. Photo categories needed:
   - Rehabilitated health facilities
   - Community meetings
   - Training sessions
   - Youth activities
   - Infrastructure projects
   - Team photos

3. **IMPORTANT**: For photos of beneficiaries:
   - Obtain written consent
   - Use anonymous/blurred faces for sensitive cases (VBG survivors)
   - Follow safeguarding protocols
   - Include photo release forms

4. Replace files in `/src/assets/images/gallery/`
   - Keep same filenames OR update imports in `SideBox.jsx`

### 2. Choose and Customize Your Theme

**Available Themes**: 11 color schemes (skin-1 through skin-11)

**How to Preview**:
1. Open any Home page file (e.g., `Home1.jsx`)
2. Find this line: `document.body.setAttribute("data-color", "color-1");`
3. Change to "color-2", "color-3", etc.
4. View in browser to see different color schemes

**Color Schemes**:
- `color-1`: Blue gradient
- `color-2`: Purple/Pink
- `color-3`: Orange
- `color-4`: Green
- `color-5`: Red/Orange
- `color-6`: Teal
- `color-7`: Dark blue
- `color-8`: Brown/Gold
- `color-9`: Pink
- `color-10`: Dark purple
- `color-11`: Navy blue

### 3. Prepare Content for Full Website

Based on your Cahier des Charges, prepare content for:

#### About Us Section
- [ ] Full organizational history (since 2016)
- [ ] Leadership bios (President, Secretary General, Coordinators)
- [ ] Team member profiles
- [ ] Organizational structure chart
- [ ] Governance documents

#### Our Interventions (8 Axes)
- [ ] Detailed description of each thematic area
- [ ] Methodology and approaches
- [ ] Target beneficiaries
- [ ] Geographic coverage
- [ ] Success metrics

#### Project Showcase
For each major project:
- [ ] Project title and summary
- [ ] Location and dates
- [ ] Donors/partners
- [ ] Beneficiaries (numbers and types)
- [ ] Activities conducted
- [ ] Results achieved
- [ ] Photos (with consent)
- [ ] Testimonials (with consent)

**Priority Projects to Document**:
1. Maternity Rehabilitation (Mudja & Munigi) - EU 9th FED
2. IDP Assistance (Camp Buganga, Minova)
3. Youth Mentoring - Sports & HIV/AIDS Awareness
4. Ex-M23 Youth Reintegration
5. University Sensitization Campaigns
6. Health Infrastructure Rehabilitation (8 facilities)
7. Water Supply Studies (Bulagiza)

#### Resources
- [ ] Annual reports (PDF format)
- [ ] Brochures (PDF format)
- [ ] Safeguarding policy
- [ ] Code of conduct
- [ ] Registration certificate
- [ ] Financial reports (as appropriate)

---

## Long-Term Development (Months 2-3)

### Full Website Structure

Once coming soon page is live, plan for full site with:

#### Navigation Menu
```
Home
├── About Us
│   ├── Who We Are
│   ├── Our Team
│   ├── Governance
│   └── History
├── Our Work
│   ├── 8 Thematic Areas (separate pages)
│   ├── Where We Work (map)
│   └── Our Approach
├── Projects
│   ├── Current Projects
│   ├── Completed Projects
│   └── Success Stories
├── Get Involved
│   ├── Partner With Us
│   ├── Volunteer
│   └── Donate (if applicable)
├── Resources
│   ├── Publications
│   ├── Reports
│   ├── News & Updates
│   └── Photo Gallery
└── Contact
```

### Technical Enhancements

#### Multilingual Support
- Implement i18n (react-i18next)
- Translate all content to French and English
- Add language switcher to header

#### Blog/News Section
- Set up blog functionality
- Content categories (projects, success stories, announcements)
- Admin interface for content management

#### Interactive Map
- Show intervention zones in Nord-Kivu and Sud-Kivu
- Pin project locations
- Click for project details

#### Analytics
- Set up Google Analytics
- Track visitor behavior
- Monitor engagement

#### SEO Optimization
- Meta tags for all pages
- Open Graph tags for social sharing
- Sitemap generation
- Schema.org markup for NGO

---

## Deployment Guide

### Pre-Deployment Checklist

- [ ] Logo replaced with official education-inclusion logo
- [ ] Social media links updated
- [ ] Contact form configured and tested
- [ ] All content proofread
- [ ] Gallery images replaced (with proper consent)
- [ ] Countdown date verified
- [ ] All pages tested on mobile devices
- [ ] Browser compatibility tested
- [ ] Performance optimization done

### Recommended Hosting Options

#### Option 1: Netlify (Recommended for beginners)
**Pros**: Free tier, automatic deployments, easy setup
**Cons**: Limited build minutes on free tier

**Steps**:
1. Sign up at https://www.netlify.com/
2. Connect your GitHub repository
3. Configure build settings:
   - Build command: `npm run build`
   - Publish directory: `dist`
4. Deploy!

#### Option 2: Vercel
**Pros**: Excellent performance, free tier, automatic deployments
**Cons**: None significant

**Steps**:
1. Sign up at https://vercel.com/
2. Import your Git repository
3. Vercel auto-detects Vite settings
4. Deploy!

#### Option 3: Traditional Hosting (cPanel, etc.)
**Steps**:
1. Run `npm run build` locally
2. Upload `dist/` folder contents to your web server
3. Point domain to the uploaded files

### Domain Setup

#### Option A: New Domain
1. Register `ycpd.org` or `ycpd.org.rw` or similar
2. Point DNS to your hosting provider
3. Wait for DNS propagation (24-48 hours)

#### Option B: Subdomain
Use existing domain: `www.yourexistingdomain.org`

### SSL Certificate
- Netlify/Vercel: Automatic free SSL
- Traditional hosting: Use Let's Encrypt (free)

---

## Content Guidelines

### Writing Style
- **Tone**: Professional, compassionate, action-oriented
- **Language**: Clear, accessible (avoid jargon)
- **Length**: 
  - Headlines: 5-10 words
  - Descriptions: 50-150 words
  - Full articles: 300-800 words

### Photo Guidelines
- **Resolution**: Minimum 1920×1080 for banners, 800×600 for content
- **Format**: JPG for photos, PNG for logos/graphics
- **Size**: Optimize to under 500KB per image
- **Consent**: Always obtain written permission
- **Dignity**: Respectful representation of beneficiaries
- **Diversity**: Show variety of projects and beneficiaries

### Safeguarding Considerations
- **Never** show identifiable photos of VBG survivors without explicit consent
- **Blur or anonymize** faces in sensitive situations
- **Avoid** photos that could put beneficiaries at risk
- **Get parent/guardian consent** for photos of children
- **Store consent forms** securely

---

## Budget Considerations

### One-Time Costs
- Domain name: $10-15/year
- Logo design (if needed): $50-500
- Professional photography (if needed): $200-1000
- Content writing (if outsourced): $500-2000

### Ongoing Costs
- Hosting: $0-20/month (free tier or basic plan)
- Domain renewal: $10-15/year
- Email service (EmailJS/Formspree): $0-10/month
- Maintenance: 2-5 hours/month (staff time)

### Free Resources Available
- Netlify/Vercel hosting (free tier)
- EmailJS (free tier: 200 emails/month)
- Formspree (free tier: 50 submissions/month)
- Let's Encrypt SSL (free)
- Google Analytics (free)

---

## Support & Training Needs

### Recommended Training
1. **Content Management** (2 hours)
   - How to update text
   - How to add images
   - How to modify links

2. **Form Management** (1 hour)
   - How to receive submissions
   - How to respond to inquiries

3. **Social Media Integration** (1 hour)
   - How to update social links
   - Best practices for sharing

4. **Basic Troubleshooting** (1 hour)
   - Common issues
   - When to contact developer

### Documentation to Create
- [ ] Content update procedures
- [ ] Image upload guidelines
- [ ] Contact form management
- [ ] Social media policy
- [ ] Website usage policy

---

## Timeline Summary

### Week 1: Immediate Updates
- Day 1-2: Review all pages, choose design
- Day 3: Replace logo
- Day 4: Add social media links
- Day 5: Test everything

### Week 2: Backend Setup
- Day 1-2: Configure contact form
- Day 3: Update countdown date
- Day 4-5: Final testing and adjustments

### Weeks 3-6: Content Preparation
- Collect and organize photos
- Write content for all sections
- Obtain necessary consents
- Prepare downloadable documents

### Months 2-3: Full Site Development
- Build additional pages
- Implement blog/news section
- Add multilingual support
- Deploy full website

---

## Questions to Answer

Before proceeding with full website development:

### Design Questions
1. Which Home page design do you prefer (1-17)?
2. Which color scheme best represents education-inclusion?
3. Do you have brand guidelines (colors, fonts)?

### Content Questions
4. Do you have a logo design ready?
5. Do you have project photos with proper consent?
6. Do you have testimonials you can share?
7. What language(s) should the site support?

### Technical Questions
8. Do you have a preferred domain name?
9. Who will manage website updates?
10. What's your budget for hosting/maintenance?

### Strategic Questions
11. Primary audience: Donors? Beneficiaries? General public?
12. Primary goal: Fundraising? Awareness? Transparency?
13. How will you measure success?

---

## Contact for Technical Support

For questions about this implementation:

**Project Location**: `/Users/mac/Desktop/react/ycpd`

**Key Files**:
- Main page: `/src/pages/Home1.jsx`
- Contact form: `/src/elements/SideBox.jsx`
- Routing: `/src/App.jsx`

**Commands**:
```bash
# Start development
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

---

## Next Steps Checklist

### This Week
- [ ] Review all 17 page variations
- [ ] Choose preferred design
- [ ] Prepare logo files
- [ ] Create/verify social media accounts
- [ ] Test contact form
- [ ] Decide on countdown date

### Next Week
- [ ] Replace logo
- [ ] Update social links
- [ ] Configure contact form backend
- [ ] Test on multiple devices
- [ ] Share preview with leadership team

### This Month
- [ ] Collect project photos
- [ ] Obtain photo consents
- [ ] Write project descriptions
- [ ] Prepare organizational documents
- [ ] Choose domain name
- [ ] Set up hosting account

### Next Month
- [ ] Deploy coming soon page
- [ ] Announce on social media
- [ ] Begin full site development
- [ ] Create content calendar
- [ ] Plan launch event

---

**Document Created**: January 15, 2026  
**Last Updated**: January 15, 2026  
**Version**: 1.0  
**Status**: Coming Soon Page Active

---

## Additional Resources

### Learning Resources
- React Documentation: https://react.dev/
- Vite Documentation: https://vitejs.dev/
- Web Accessibility: https://www.w3.org/WAI/
- NGO Website Best Practices: Search for recent guides

### Tools Mentioned
- EmailJS: https://www.emailjs.com/
- Formspree: https://formspree.io/
- Netlify: https://www.netlify.com/
- Vercel: https://vercel.com/
- Google Analytics: https://analytics.google.com/

---

**Good luck with your education-inclusion website launch! 🎉**
