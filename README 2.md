# YCPD Website - Youth Center for Peace and Development

## About YCPD

**Youth Center for Peace and Development (YCPD)** is an NGO working to promote the well-being of vulnerable people affected by conflicts in North and South Kivu provinces (DRC), particularly women, youth, and children, through protection and community development actions.

### Organization Details

- **Registration Number:** N° JUST.112/DP-SK/CA/5036/2016
- **Established:** 2016
- **Headquarters:** B.P. 55, Cyangugu, Rwanda
- **Working Areas:** Nord-Kivu & Sud-Kivu, Democratic Republic of Congo

### Contact Information

- **Email:** ycpdasbl@gmail.com
- **Phone:** +243 997 186 917 / +243 853 791 760

## Mission & Vision

### Vision
Promoting the well-being of vulnerable people affected by conflicts in North and South Kivu provinces, particularly women, youth and children, through protection and community development actions.

### Mission
Working in the interest of vulnerable people affected by conflicts, targeting women, young people and children. In a concerted manner, collaborating with other Congolese civil society organizations in the fight for the protection and promotion of their rights, while seeking and promoting well-being in urban and rural areas.

## Core Intervention Areas

1. **Human Rights and Humanitarian Action** - Awareness on human rights with focus on fighting violence
2. **Peaceful Coexistence** - Promoting peace in post-conflict zones (Rutshuru, Masisi, Walungu, Kabare)
3. **Psychosocial Support** - Supporting children and youth affected by trauma
4. **Protection Monitoring** - Documenting violations of displaced/refugee rights
5. **Access to Basic Social Services** - Facilitating education and health services
6. **Fighting Violence Against Women** - Psycho-judicial support and economic reintegration
7. **Youth Mentoring** - Professional skills training (welding, carpentry, masonry)
8. **Infrastructure Development** - Construction and rehabilitation of health centers, schools, markets

## Technology Stack

This website is built using:

- **React 18.3.1** - UI framework
- **Vite 6.0.5** - Build tool and dev server
- **React Router DOM** - Client-side routing
- **LightGallery** - Image gallery functionality
- **Chart.js** - Data visualization

## Project Structure

```
ycpd/
├── src/
│   ├── pages/          # 17 different home page variations
│   │   ├── Home1.jsx   # Main landing page (default route)
│   │   ├── Home2.jsx   # Alternative landing page
│   │   └── ...
│   ├── elements/       # Reusable components
│   │   ├── SideBox.jsx        # Contact form sidebar
│   │   ├── SubscribeModel.jsx # Newsletter subscription modal
│   │   ├── Particles.jsx      # Particle effect backgrounds
│   │   ├── DoughnutChart.jsx  # Chart component
│   │   └── Swicher.jsx        # Theme switcher
│   ├── assets/
│   │   ├── images/     # Images, logos, backgrounds
│   │   ├── css/        # Stylesheets and themes
│   │   ├── fonts/      # Custom fonts
│   │   └── plugins/    # Third-party libraries
│   ├── App.jsx         # Main app component with routing
│   ├── contextApi.jsx  # React Context for state management
│   └── main.jsx        # Application entry point
└── public/             # Static assets
```

## Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn

### Installation

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

### Development URLs

- Main page: http://localhost:5173/
- Alternative demos: http://localhost:5173/index-2 through http://localhost:5173/index-17

## Current Implementation Status

### ✅ Completed

- [x] Project setup with React + Vite
- [x] 17 different coming soon page variations
- [x] Contact form sidebar with YCPD information
- [x] Newsletter subscription modal
- [x] Updated contact information (email, phone, location)
- [x] Updated branding and copyright to YCPD
- [x] Countdown timer for website launch
- [x] Responsive design
- [x] Multiple theme options (11 color schemes)
- [x] Particle effects and animations

### 🔄 Needs Customization

- [ ] **Replace logo files** with official YCPD logo:
  - `/src/assets/images/logo1.png` (main logo)
  - `/src/assets/images/logo2.png` through `logo11.png` (theme variations)
  
- [ ] **Update gallery images** in `/src/assets/images/gallery/`:
  - Replace with real YCPD project photos
  - Ensure proper consent and permissions for photos of beneficiaries
  
- [ ] **Add social media links** in all Home pages:
  - Facebook, Twitter, LinkedIn, etc.
  - Currently placeholder links with `href="#"`
  
- [ ] **Configure contact form backend**:
  - Set up form submission endpoint
  - Configure email notifications
  
- [ ] **Update launch countdown date**:
  - Currently set to March 31, 2026
  - Adjust in `Home1.jsx` and `Home2.jsx` (and others as needed)
  
- [ ] **Add more content pages**:
  - About Us page
  - Our Projects page
  - Our Team page
  - News/Blog section
  - Partners page
  - Resources/Publications section

### 📋 Todo - Future Development

Based on the Cahier des Charges, the following features should be developed:

#### Priority 1 - Essential Pages
- [ ] Full About Us section (history, governance, team)
- [ ] Detailed intervention areas (8 thematic axes)
- [ ] Project showcase with case studies
- [ ] Partners and donors page
- [ ] Contact page with working form

#### Priority 2 - Content Features
- [ ] Multilingual support (French/English)
- [ ] News/Blog section
- [ ] Photo and video gallery
- [ ] Downloadable resources (reports, publications)
- [ ] Testimonials from beneficiaries
- [ ] Impact statistics dashboard

#### Priority 3 - Advanced Features
- [ ] Interactive map of intervention zones
- [ ] Donor portal (optional)
- [ ] Event calendar
- [ ] Search functionality
- [ ] SEO optimization
- [ ] GDPR compliance for data protection

## Key Files to Update

### 1. Logo Files
Replace these with your official logo:
- `/src/assets/images/logo1.png` - Used in Home1
- `/src/assets/images/logo2.png` - Used in Home2
- `/src/assets/images/logo5.png` - Used in Home5
- `/src/assets/images/logo11.png` - Used in Home14

### 2. Contact Information
Already updated in:
- `/src/elements/SideBox.jsx` - Contact sidebar
- All email, phone, and location information now reflects YCPD details

### 3. Social Media Links
Update in all Home pages (currently placeholder):
```jsx
<a className="fa fa-facebook" href="#"></a>
<a className="fa fa-twitter" href="#"></a>
<a className="fa fa-linkedin" href="#"></a>
```

### 4. Theme Colors
Available themes in `/src/assets/css/skin/`:
- skin-1.css through skin-11.css
- Change theme by modifying `data-color` attribute in each Home page

## Deployment

### Build for Production

```bash
npm run build
```

This creates an optimized production build in the `dist/` folder.

### Deployment Options

- **Netlify**: Connect your Git repository for automatic deployments
- **Vercel**: Zero-config deployment for Vite apps
- **GitHub Pages**: Use with `gh-pages` package
- **Traditional Hosting**: Upload `dist/` folder contents to your web server

## Support & Maintenance

### Getting Help

For technical issues or questions about this codebase:
1. Check the documentation in this README
2. Review the inline code comments
3. Contact the development team

### Updating Content

To update text content:
1. Locate the relevant component in `/src/pages/` or `/src/elements/`
2. Edit the JSX text content
3. Save and the dev server will hot-reload

To update images:
1. Place new images in `/src/assets/images/`
2. Import them at the top of the component
3. Replace the `src` attribute

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## License

© 2026 Youth Center for Peace and Development (YCPD)
All rights reserved.

## Credits

- Template Framework: React + Vite
- UI Components: Bootstrap-based custom components
- Animation Library: WOW.js
- Icons: Font Awesome
- Particles: Custom particle effects

---

**Last Updated:** January 15, 2026
**Version:** 1.0.0
**Status:** Coming Soon Page - Active Development
