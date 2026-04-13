# Quick Email Setup - Choose Your Method

Your portfolio contact form is working! Messages are logged on the server, but to receive them at **hk817083@gmail.com**, pick ONE method below:

## 🟢 Method 1: Formspree (Easiest - 2 minutes)

This is the simplest. Messages go directly to your email.

### Setup:
1. Go to [formspree.io](https://formspree.io)
2. Click "Get Started" 
3. Enter hk817083@gmail.com
4. You'll see a form ID like: `abc123def456`
5. Create `.env.local` in your project root:
   ```
   NEXT_PUBLIC_FORMSPREE_FORM_ID=abc123def456
   ```
6. Restart your dev server: `npm run dev`
7. ✅ Test the contact form - emails should arrive!

---

## 🟡 Method 2: Discord Webhook (Best for Monitoring - 3 minutes)

Get instant notifications when someone contacts you. See messages in a Discord channel in real-time.

### Setup:
1. Go to [discord.com](https://discord.com) and login to your server
2. Create a channel called `#portfolio-contact` (or use existing channel)
3. Right-click channel → "Edit Channel"
4. Go to "Integrations" → "Webhooks" → "New Webhook"
5. Copy the webhook URL (looks like: `https://discord.com/api/webhooks/123...`)
6. Create `.env.local` in project root:
   ```
   DISCORD_WEBHOOK_URL=https://discord.com/api/webhooks/YOUR_WEBHOOK_URL_HERE
   ```
7. Restart dev server: `npm run dev`
8. ✅ Test contact form - messages appear in Discord!

---

## 🔴 Method 3: Check Server Logs (Free, but manual)

Messages are already being logged to your server console.

### To see messages:
- In development: Look at terminal running `npm run dev` 
- In production (Vercel): Check deployment logs at vercel.com → your project → Deployments → Logs

---

## 📋 My Recommendation

**Use Discord Webhook** because:
- ✅ Completely free
- ✅ Real-time notifications with formatting
- ✅ Can forward to email from Discord
- ✅ Professional looking message embeds
- ✅ Works during development AND production

---

## Test Your Setup

1. Add your chosen method to `.env.local`
2. Run `npm run dev`
3. Go to http://localhost:3000
4. Scroll to Contact section
5. Fill form and submit
6. Check Discord/Email for message

You should see:
- "✓ Message received!" confirmation on screen
- Message received in Discord OR your email

---

## Troubleshooting

**Discord webhook not working?**
- Copy the FULL URL (starts with https://discord.com/api/webhooks/)
- Make sure webhook has "Send Messages" permission
- Check Discord isn't blocking incoming webhooks

**Formspree not working?**
- Double-check form ID (no spaces)
- Verify you confirmed the form email in Formspree
- Check spam folder for Formspree confirmation

**Still not working?**
- Check `.env.local` file exists in project root (not in src/)
- Restart dev server after adding `.env.local`
- Clear browser cache (Ctrl+Shift+Delete)

---

## Next: Deploy to Vercel

Once email is working locally:
1. Commit your code: `git add .` → `git commit -m "Add email service"`
2. Push to GitHub
3. Go to [vercel.com](https://vercel.com)
4. Import your portfolio project
5. Add your environment variables in "Environment Variables"
6. Deploy! 🚀

Done! Your portfolio will be live at **yourname.vercel.app**

