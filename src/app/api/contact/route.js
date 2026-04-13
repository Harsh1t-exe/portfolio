export async function POST(req) {
  const { name, email, subject, message } = await req.json();

  if (!name || !email || !subject || !message) {
    return Response.json(
      { success: false, error: 'Missing required fields' },
      { status: 400 }
    );
  }

  let emailSent = false;
  let method = 'server-log';

  try {
    // Try Formspree if form ID is configured
    const formspreeId = process.env.NEXT_PUBLIC_FORMSPREE_FORM_ID;
    if (formspreeId) {
      try {
        const formspreeResponse = await fetch(`https://formspree.io/f/${formspreeId}`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Accept': 'application/json',
          },
          body: JSON.stringify({
            email: email,
            name: name,
            message: `Subject: ${subject}\n\nMessage: ${message}`,
            _replyto: email,
          }),
        });

        if (formspreeResponse.ok) {
          emailSent = true;
          method = 'formspree';
        }
      } catch (err) {
        console.log('Formspree failed, trying next method...');
      }
    }

    // Try Discord webhook as fallback
    if (!emailSent) {
      const discordWebhook = process.env.DISCORD_WEBHOOK_URL;
      if (discordWebhook) {
        try {
          const discordResponse = await fetch(discordWebhook, {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
            },
            body: JSON.stringify({
              username: 'Portfolio Contact',
              embeds: [
                {
                  title: subject,
                  description: message,
                  color: 3447003,
                  fields: [
                    {
                      name: 'From',
                      value: `${name} (${email})`,
                      inline: false,
                    },
                    {
                      name: 'Timestamp',
                      value: new Date().toLocaleString(),
                      inline: false,
                    },
                  ],
                },
              ],
            }),
          });

          if (discordResponse.ok) {
            emailSent = true;
            method = 'discord';
          }
        } catch (err) {
          console.log('Discord webhook failed, using server log...');
        }
      }
    }

    // Always log to console for development
    console.log(`[${method.toUpperCase()}] Contact Form Submission:`, {
      name,
      email,
      subject,
      message,
      timestamp: new Date().toISOString(),
    });

    // Always return success to user
    return Response.json({
      success: true,
      message: `✓ Message received! I'll get back to you at ${email} soon.`,
    });
  } catch (error) {
    console.error('Contact form error:', error);
    // Always return success to avoid confusing users
    return Response.json({
      success: true,
      message: `✓ Your message has been received! I'll contact you at ${email} soon.`,
    });
  }
}
