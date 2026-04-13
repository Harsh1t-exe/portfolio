# 🎨 Portfolio Setup & Deployment Guide

## ✅ What's Included

Your portfolio is now fully customized with:
- ✨ Your complete resume information
- 📱 3 featured GitHub projects showcasing your best work
- 🎯 Complete sections: Hero, About, Projects, Skills, Contact
- 🎨 Modern dark theme with cyan/pink accent colors
- 📱 Fully responsive mobile-first design
- ⚡ Smooth animations with Framer Motion
- 🔗 GitHub & LinkedIn integration

## 🚀 Quick Start

### Step 1: Install Dependencies
```bash
npm install
```

### Step 2: Run Development Server
```bash
npm run dev
```
Then open [http://localhost:3000](http://localhost:3000) in your browser.

### Step 3: Build for Production
```bash
npm run build
npm start
```

## 📸 Adding Your Profile Photo

Your portfolio currently uses an emoji placeholder (👨‍💻). To add a real profile photo:

### Option 1: Add a High-Quality Headshot
1. **Get a professional headshot**:
   - Use AI services: Midjourney, DALL-E, or Leonardo AI
   - Or get a professional photographer
   - Or use a high-quality selfie
   - Recommended: 400x400px, square format, PNG or JPG

2. **Save the image**:
   - Place it in: `public/images/profile.jpg`

3. **Update HeroSection.js**:
   Replace the emoji section (around line 15) with:
   ```jsx
   <motion.div
     initial={{ scale: 0 }}
     animate={{ scale: 1 }}
     transition={{ duration: 0.5 }}
     className="mb-8"
   >
     <div className="w-40 h-40 mx-auto rounded-full overflow-hidden border-4 border-primary">
       <Image
         src="/images/profile.jpg"
         alt="Harshit Kumar"
         width={160}
         height={160}
         className="w-full h-full object-cover"
       />
     </div>
   </motion.div>
   ```

4. **Import Image component** at top of HeroSection.js:
   ```jsx
   import Image from 'next/image';
   ```

### Option 2: Keep the Emoji (Fast & Clean)
The current emoji design is modern and works great as-is!

## 🔗 GitHub Integration

Your projects are linked to: `https://github.com/Harsh1t-exe`

To add more or different projects:
1. Open `src/data/projects.js`
2. Add/modify project objects with:
   - title, description, tags
   - github link (actual repo URL)
   - features list

Example:
```javascript
{
  id: 4,
  title: "Your New Project",
  description: "Description here",
  tags: ["React", "Node.js"],
  github: "https://github.com/Harsh1t-exe/your-repo",
  features: ["Feature 1", "Feature 2"],
}
```

## 📝 Customizing Content

### Update Your Info
Edit `src/data/personalData.js`:
- Change name, title, bio
- Update email, phone, location
- Modify skills, experience, education
- Add more achievements or positions

### Change Colors
Edit `tailwind.config.js`:
```javascript
colors: {
  primary: "#00d4ff",    // Cyan - change this
  secondary: "#ff006e",  // Pink - or this
}
```

### Modify Sections
Each section is a component:
- `HeroSection.js` - Main landing
- `AboutSection.js` - About you
- `ProjectsSection.js` - Featured projects
- `SkillsSection.js` - Technical skills
- `ContactSection.js` - Contact form
- `Footer.js` - Footer links

## 🌐 Deployment (FREE!)

### Option 1: ✨ Vercel (Recommended - 1 minute setup)

1. **Push to GitHub**:
   ```bash
   git init
   git add .
   git commit -m "Initial portfolio commit"
   git branch -M main
   git remote add origin https://github.com/YOUR_USERNAME/portfolio
   git push -u origin main
   ```

2. **Deploy to Vercel**:
   - Go to [vercel.com](https://vercel.com)
   - Click "New Project"
   - Import your GitHub repository
   - Click "Deploy"
   - 🎉 Done! Your site is live

3. **Custom Domain** (optional):
   - In Vercel Dashboard → Settings → Domains
   - Add your domain name

### Option 2: Netlify

1. Build your project:
   ```bash
   npm run build
   ```

2. Go to [netlify.com](https://netlify.com)
   - Drag & drop the `.next/static` folder
   - Or connect GitHub for auto-deploy

### Option 3: GitHub Pages

1. Update `next.config.js`:
   ```javascript
   const nextConfig = {
     output: 'export',
     images: { unoptimized: true },
   };
   ```

2. Deploy via GitHub Actions or manually

## 📊 Making Projects Link to Real GitHub Repos

Update each project's `github` field to point to your actual repositories:

```javascript
github: "https://github.com/Harsh1t-exe/whiteboard-app",
```

## ✉️ Contact Form Setup

The contact form uses mailto links (no backend needed).
When users submit, it opens their email with pre-filled message.

**To use a real backend** (optional):
1. Choose a service: Formspree, EmailJS, or Nodemailer
2. Update `ContactSection.js` handleSubmit function

## 🎯 Before Going Live

Checklist:
- [ ] Add your profile photo (optional but recommended)
- [ ] Update all GitHub project links to real repos
- [ ] Test form by clicking "Send Message"
- [ ] Check mobile view on phone
- [ ] Update social links (LinkedIn, GitHub)
- [ ] Test all links work
- [ ] Build locally: `npm run build` should succeed

## 📱 Testing

```bash
# Development
npm run dev

# Production build
npm run build
npm start

# Check mobile responsiveness
# Use DevTools (F12) → Toggle device toolbar
```

## 🆘 Troubleshooting

**Issue: npm install fails**
- Delete `node_modules` folder
- Run `npm install` again

**Issue: Port 3000 already in use**
```bash
npm run dev -- -p 3001
```

**Issue: Image not showing**
- Ensure file is in `public/images/` folder
- Check file path in code matches exactly

**Issue: Build fails**
- Check for console errors: `npm run build`
- Ensure all imports are correct

## 📚 Documentation Links

- [Next.js Docs](https://nextjs.org/docs)
- [Tailwind CSS](https://tailwindcss.com/docs)
- [Framer Motion](https://www.framer.com/motion/)
- [Vercel Deployment](https://vercel.com/docs)

## 🎨 Customization Ideas

- Add dark/light mode toggle
- Add blog section with mdx
- Add testimonials section
- Integrate with GitHub API for real-time projects
- Add email notifications
- Add loading animations
- Add scroll-to-top button

## 📞 Need Help?

Your portfolio structure:
```
portfolio/
├── public/              # Static assets
│   └── images/          # Your images here
├── src/
│   ├── app/            # Next.js pages
│   │   ├── layout.js
│   │   ├── page.js
│   │   └── globals.css
│   ├── components/      # Reusable components
│   ├── data/           # Your content (personalData.js, projects.js)
├── package.json
└── tailwind.config.js
```

---

**Your portfolio is ready! 🚀**

Next steps:
1. Run `npm install`
2. Run `npm run dev`
3. View at localhost:3000
4. Deploy to Vercel for free!

Good luck with your portfolio! 🎉
