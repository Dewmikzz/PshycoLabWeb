# EmailJS Contact Form Setup Guide

Your contact form is now ready! Follow these steps to complete the EmailJS setup:

## Step 1: Create EmailJS Account

1. Go to [https://www.emailjs.com/](https://www.emailjs.com/)
2. Click "Sign Up" and create a free account
3. Verify your email address

## Step 2: Add Email Service

1. In your EmailJS dashboard, go to **Email Services**
2. Click "Add New Service"
3. Choose your email provider (Gmail, Outlook, etc.)
4. Follow the connection instructions
5. **Copy your Service ID** (looks like: `service_abc123`)

## Step 3: Create Email Template

1. Go to **Email Templates** in the dashboard
2. Click "Create New Template"
3. Use this template structure:

```
Subject: New Contact Form Submission from {{from_name}}

From: {{from_name}}
Email: {{from_email}}

Message:
{{message}}

---
Sent from Pshyco Lab Contact Form
```

4. Make sure to use these variable names:
   - `{{from_name}}`
   - `{{from_email}}`
   - `{{message}}`
   - `{{to_name}}`

5. Set the "To Email" to your business email (e.g., hello@pshycolab.com)
6. **Copy your Template ID** (looks like: `template_xyz789`)

## Step 4: Get Your Public Key

1. Go to **Account** → **General**
2. Find your **Public Key** (looks like: `aBcDeFgHiJkLmNoPqR`)
3. Copy it

## Step 5: Configure Your Environment Variables

1. In your project root, create a file named `.env.local`
2. Add your credentials:

```env
NEXT_PUBLIC_EMAILJS_SERVICE_ID=service_abc123
NEXT_PUBLIC_EMAILJS_TEMPLATE_ID=template_xyz789
NEXT_PUBLIC_EMAILJS_PUBLIC_KEY=aBcDeFgHiJkLmNoPqR
```

3. Replace the values with your actual IDs from EmailJS

## Step 6: Restart Your Development Server

```bash
# Stop the current server (Ctrl+C)
# Then restart:
npm run dev
```

## Step 7: Test Your Form

1. Open your website
2. Navigate to the Contact section
3. Fill out the form with test data
4. Click "Send Message"
5. Check your email inbox for the test message

## Email Limits (Free Tier)

- **200 emails per month**
- **50 requests per hour**
- Perfect for most small to medium businesses

## Security Notes

- ✅ `.env.local` is already in `.gitignore` (not committed to GitHub)
- ✅ EmailJS keys are safe to use in client-side code
- ✅ Form includes loading states and error handling
- ✅ All fields are required and validated

## Troubleshooting

### "Failed to send message" error
- Check that all environment variables are set correctly
- Verify your EmailJS service is connected
- Check your EmailJS dashboard for error logs
- Make sure you restarted the dev server after adding .env.local

### Not receiving emails
- Check your spam folder
- Verify the "To Email" in your EmailJS template
- Make sure your email service is properly connected in EmailJS
- Check EmailJS dashboard logs for delivery status

## Need Help?

- EmailJS Documentation: [https://www.emailjs.com/docs/](https://www.emailjs.com/docs/)
- EmailJS Support: [https://www.emailjs.com/support/](https://www.emailjs.com/support/)

---

Your contact form is now fully functional! 🎉
