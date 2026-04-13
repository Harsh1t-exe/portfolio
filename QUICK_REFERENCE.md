# 🚀 Quick Command Reference

## Start Development Server
```bash
npm run dev
```
📍 Open: http://localhost:3000

## Test Build (what Vercel will deploy)
```bash
npm run build
npm start
```

## Check for Errors
```bash
npm run lint
```

## Install Dependencies (if needed)
```bash
npm install
```

---

## Environment Variables Setup

### Create `.env.local` with ONE of:

**Option 1: Discord Webhook**
```
DISCORD_WEBHOOK_URL=https://discord.com/api/webhooks/YOUR_ID/YOUR_TOKEN
```

**Option 2: Formspree**
```
NEXT_PUBLIC_FORMSPREE_FORM_ID=YOUR_FORM_ID
```

---

## Files to Know

| File | What It Does |
|------|---------|
| `src/app/page.js` | Main portfolio page (all sections) |
| `src/components/*.js` | Individual components |
| `src/data/personalData.js` | Your info (editable) |
| `src/data/projects.js` | Featured projects (editable) |
| `src/app/api/contact/route.js` | Email handler |
| `tailwind.config.js` | Theme colors |
| `public/Harshit-Resume.pdf` | Your resume |
| `public/Para-QNet-Research.pdf` | Research paper |

---

## Common Tasks

### Change Theme Colors
Edit `tailwind.config.js`:
```javascript
primary: '#00d4ff',     // Cyan
secondary: '#ff006e',  // Pink
```

### Update Your Info
Edit `src/data/personalData.js`

### Add a Project
Edit `src/data/projects.js`

### Change Resume
Replace `public/Harshit-Resume.pdf`

### Change Research Paper
Replace `public/Para-QNet-Research.pdf`

---

## Deploy to Vercel

```bash
# 1. Make sure everything works locally
npm run dev

# 2. Commit and push
git add .
git commit -m "Portfolio ready"
git push origin main

# 3. Go to vercel.com
# 4. Click "New Project"
# 5. Select your GitHub repo
# 6. Add environment variables
# 7. Click "Deploy"
```

🎉 Your portfolio is now live!

---

## Troubleshooting

| Problem | Solution |
|---------|----------|
| Port 3000 in use | `npm run dev -- -p 3001` |
| env variables not working | Restart `npm run dev` |
| Changes not showing | Clear browser cache (Ctrl+Shift+Delete) |
| Build fails | Check `npm run lint` for errors |
| Email not sending | Check `.env.local` exists in project root |

---

## Need Help?

- **SETUP_FINAL.md** - Full setup guide
- **QUICK_EMAIL_SETUP.md** - Email configuration
- **PORTFOLIO_STATUS.md** - Complete overview

