# EmailJS Template Configuration Guide

## Step-by-Step Setup Instructions

### 1. Go to EmailJS Email Templates

1. Log in to your EmailJS dashboard at [https://dashboard.emailjs.com/](https://dashboard.emailjs.com/)
2. Click on **"Email Templates"** in the left sidebar
3. Click **"Create New Template"**

---

### 2. Configure Template Settings

Fill in the form with these values:

#### **Template Name**
```
Pshyco Lab Contact Form
```
(You can name it anything, this is just for your reference)

#### **To Email**
```
hello@pshycolab.com
```
(Change this to your business email where you want to receive messages)

#### **Subject**
```
New Contact Form Submission from {{from_name}}
```

---

### 3. Email Address Configuration

#### **From Name**
```
{{from_name}}
```
✅ This will show the **sender's name** in your inbox

#### **From Email**
Select: **"Use Default Email Address"**
✅ This uses your EmailJS service email

#### **Reply To**
```
{{from_email}}
```
✅ When you reply to the email, it goes to the **sender's email address**

#### **Bcc**
Leave empty

#### **Cc**
Leave empty

---

### 4. Template Variables Explained

These are the variables automatically sent from your contact form:

| Variable | Source | What It Contains |
|----------|--------|-----------------|
| `{{from_name}}` | Sender's Name Field | User's full name |
| `{{from_email}}` | Sender's Email Field | User's email address |
| `{{message}}` | Sender's Message Field | User's message/inquiry |
| `{{to_name}}` | Your Company | "Pshyco Lab" (or your company name) |

---

### 5. Email Content

#### **HTML Version** (Recommended)
1. Copy the entire content from `EMAILJS_TEMPLATE_HTML.html`
2. Paste it into the template editor
3. Make sure to toggle **HTML** switch to **ON**

#### **Plain Text Version** (Alternative)
1. Copy content from `EMAILJS_TEMPLATE.txt`
2. Paste it into the template editor
3. Keep **HTML** switch **OFF**

---

### 6. Email Preview

Your email will look like this when someone submits:

```
Subject: New Contact Form Submission from John Doe

From: John Doe
To: hello@pshycolab.com
Reply-To: john@company.com

[Professional HTML Layout]
Message from: John Doe
john@company.com
Just now

"Hi, I'm interested in your web development services..."

[Reply Now Button] → Replies to john@company.com
```

---

### 7. Save Template

1. Click **"Save"** button at the bottom
2. You'll see your **Template ID** displayed
   - Example: `template_abc123xyz`
3. **Copy this Template ID** and add it to your `.env.local`

---

### 8. Verify in .env.local

Make sure your environment variables are set correctly:

```env
NEXT_PUBLIC_EMAILJS_SERVICE_ID=service_xyz123
NEXT_PUBLIC_EMAILJS_TEMPLATE_ID=template_abc123xyz  ← Your new template ID
NEXT_PUBLIC_EMAILJS_PUBLIC_KEY=your_public_key_here
```

Then restart your dev server:
```bash
npm run dev
```

---

### 9. Test Your Template

1. Go to your website contact form
2. Fill in:
   - **Name**: Your name
   - **Email**: Your email
   - **Message**: Test message
3. Click "Send Message"
4. Check `hello@pshycolab.com` inbox
5. You should receive the professional email! ✅

---

## Important Notes

⚠️ **Variable Names Matter**
- Our contact form sends: `from_name`, `from_email`, `message`, `to_name`
- Use these exact names in your template with `{{` and `}}`
- Wrong names = variables won't populate

⚠️ **To Email Address**
- This is where YOU receive messages (hello@pshycolab.com)
- Sender uses Reply To field to respond back

⚠️ **From Email**
- Always use "Use Default Email Address"
- This ensures delivery reliability

---

## Troubleshooting

**"Variables not showing in email?"**
- Verify you're using correct names: `{{from_name}}`, not `{{name}}`
- Make sure HTML is toggled if using HTML template
- Check EmailJS dashboard for error logs

**"Can't reply to sender?"**
- Make sure Reply To field is: `{{from_email}}`
- Check that you're clicking reply in your email client

**"Email not received?"**
- Check spam/junk folder
- Verify To Email address is correct
- Check EmailJS service is connected

---

## Quick Reference Card

```
To Email:           hello@pshycolab.com
From Name:          {{from_name}}
From Email:         Use Default Email Address
Reply To:           {{from_email}}
Subject:            New Contact Form Submission from {{from_name}}
Template HTML:      [Copy from EMAILJS_TEMPLATE_HTML.html]
```

✅ Done! Your template is now configured and ready to receive messages!
