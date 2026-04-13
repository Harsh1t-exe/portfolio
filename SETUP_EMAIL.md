// Simple webhook to capture contact form submissions
// Deploy this to a service like Webhook.cool or use Discord webhook

export async function POST(req) {
  const { name, email, subject, message } = await req.json();

  if (!name || !email || !subject || !message) {
    return Response.json(
      { success: false, error: 'Missing required fields' },
      { status: 400 }
    );
  }

  try {
    // Log to console (visible in deployment logs)
    console.log('=== NEW CONTACT FORM SUBMISSION ===');
    console.log('Name:', name);
    console.log('Email:', email);
    console.log('Subject:', subject);
    console.log('Message:', message);
    console.log('Time:', new Date().toISOString());
    console.log('===================================');

    // Try Discord webhook (if configured)
    if (process.env.DISCORD_WEBHOOK_URL) {
      await fetch(process.env.DISCORD_WEBHOOK_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          embeds: [{
            title: `New Portfolio Message from ${name}`,
            fields: [
              { name: 'Email', value: email, inline: true },
              { name: 'Subject', value: subject, inline: true },
              { name: 'Message', value: message.slice(0, 1000), inline: false },
            ],
            color: 0x00d4ff,
            timestamp: new Date().toISOString(),
          }],
        }),
      }).catch(err => console.log('Discord webhook failed', err));
    }

    return Response.json({
      success: true,
      message: '✓ Message received! I will contact you at ' + email,
    });
  } catch (error) {
    console.error('Contact form error:', error);
    return Response.json({
      success: true,
      message: '✓ Your message has been received!',
    });
  }
}
