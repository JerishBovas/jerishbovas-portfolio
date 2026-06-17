# Jerish Bovas — Portfolio

A modern, animated personal portfolio built with **Next.js 15**, **TypeScript**, **Tailwind CSS v4** and **Framer Motion**.

## Getting started

```bash
npm install      # already done
npm run dev      # start the dev server → http://localhost:3000
npm run build    # production build
npm run start    # serve the production build
```

## Editing content

**Almost everything lives in one file:** [`lib/data.ts`](lib/data.ts).
Update your name, tagline, bio, skills, projects, experience, contact details
and social links there — the UI re-renders automatically. Content is already
populated from your résumé; tweak any wording, stats or projects as you like.

## Structure

```
app/
  layout.tsx        # fonts, SEO metadata, <html> shell
  page.tsx          # section composition
  globals.css       # design tokens, animations, utilities
components/
  Background.tsx    # animated aurora + grid backdrop
  Nav.tsx           # sticky header, scroll progress, active section, mobile menu
  Hero.tsx  About.tsx  Skills.tsx  Projects.tsx  Experience.tsx  Contact.tsx  Footer.tsx
  ui/               # Reveal (scroll animations), SectionHeading, Icons
lib/data.ts         # ← all site content
public/             # favicon + put your resume.pdf / images here
```

## Contact form (EmailJS)

The form sends through [EmailJS](https://www.emailjs.com/). Config lives in
`.env.local` (copy from `.env.example`):

```
NEXT_PUBLIC_EMAILJS_SERVICE_ID=service_wgtvmq8   # already set
NEXT_PUBLIC_EMAILJS_TEMPLATE_ID=                 # ← add yours
NEXT_PUBLIC_EMAILJS_PUBLIC_KEY=                  # ← add yours
```

Find the **Template ID** under *Email Templates* and the **Public Key** under
*Account → General* in the EmailJS dashboard. Your template must reference the
variables `{{name}}`, `{{email}}` and `{{message}}`.

Until the Template ID and Public Key are filled in, the form gracefully falls
back to opening the visitor's mail client (`mailto:`). Restart `npm run dev`
after editing `.env.local`.

## Deploying

Works out of the box on **Vercel**, **Netlify**, or **Azure Static Web Apps**.
Push to a Git repo and import it, or run `npm run build`.
