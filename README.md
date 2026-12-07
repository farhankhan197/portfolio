# Farhan Khan Portfolio (`farhankhan.site`)

Personal developer portfolio built with Next.js 15, React 19, Tailwind CSS v4, Framer Motion, and an interactive HTML5 canvas starfield.

## Features

- **Interactive Starfield**: Custom HiDPI canvas starfield with hold-to-warp acceleration and dark/light theme support.
- **Work Experience Timeline & Projects**: Reverse-chronological career timeline and single-column project cards driven by `lib/data.tsx`.
- **Contact Mailer**: Validated `/api/contact` endpoint powered by Resend.
- **Built-in Resume**: Serves the latest PDF directly from `/Farhan_Khan_Resume.pdf`.

## Local Development

1. Install dependencies:
   ```bash
   npm install
   ```
2. Copy `.env.example` to `.env.local` and set your Resend key:
   ```bash
   cp .env.example .env.local
   ```
3. Start the dev server:
   ```bash
   npm run dev
   ```
4. Build for production:
   ```bash
   npm run build
   ```
