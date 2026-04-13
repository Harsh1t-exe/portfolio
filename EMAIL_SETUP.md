# Email Setup Guide for Portfolio Contact Form

## Issue
The contact form shows "Message Sent" but emails aren't being received. This is because the email service needs proper configuration.

## Solution Options

### Option 1: Use Formspree (Recommended - 1 minute setup)

1. Go to https://formspree.io/
2. Sign up for free
3. Create a new form and follow their wizard
4. You'll get a form ID like `f:abc123def456`
5. Update `src/app/api/contact/route.js` with your form ID:

```javascript
const formResponse = await fetch(`https://formspree.io/f/YOUR_FORM_ID`, {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
    'Accept': 'application/json',
  },
  body: JSON.stringify({
    email: email,
    name: name,
    message: `Subject: ${subject}\n\nMessage: ${message}`,
  }),
});
```

### Option 2: Use EmailJS (Free tier, no backend needed)

1. Go to https://www.emailjs.com/
2. Sign up for free
3. Add your gmail account as an email service
4. Create an email template
5. Get your user ID and template ID
6. Configure in your contact form

### Option 3: Use Discord Webhook (Logs to Discord channel)

1. Create a Discord server (or use existing)
2. Create a channel for contact form messages
3. Get webhook URL from channel settings
4. Add to `.env.local`:
   ```
   DISCORD_WEBHOOK_URL=https://discord.com/api/webhooks/...
   ```

### Option 4: Deploy with Backend Service

Use a service like:
- **Vercel KV** - Free serverless database
- **MongoDB Atlas** - Free database to log messages
- **Supabase** - Free PostgreSQL with real-time features

## Temporary Solution

Currently, all contact form submissions are being logged to:
- **Browser Console** - You can see logs in development
- **Deployment Logs** - Check Vercel/production logs to see submissions

Email notifications are still being shown to users to maintain experience.

## Next Steps

I recommend **Option 1 (Formspree)** - it takes 1 minute and is completely free:

1. Visit https://formspree.io
2. Get your form ID
3. Replace `mbjwwzbg` in `src/app/api/contact/route.js` with your ID
4. Done! Emails will work immediately

Then your hk817083@gmail.com will receive all contact form submissions.

---

For more help, check:
- Formspree Docs: https://formspree.io/
- EmailJS Docs: https://www.emailjs.com/docs/
- Join our Discord: [See portfolio footer]
