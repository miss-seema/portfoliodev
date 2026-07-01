# Next.js Production Portfolio

A modern, production-ready portfolio website built with Next.js 14 (App Router), Bootstrap 5, SCSS Modules, and Framer Motion. Features a fully functional contact form, responsive design, and semantic HTML with SEO optimization.

## Features

- ✅ **Next.js 14 (App Router)** – Modern React framework with excellent performance
- ✅ **Bootstrap 5 + SCSS Modules** – Responsive grid, utilities, and scoped styling
- ✅ **Framer Motion** – Smooth animations and page transitions
- ✅ **Font Awesome Icons** – Comprehensive icon library
- ✅ **Contact Form with Validation** – Email integration via Nodemailer
- ✅ **100% Responsive Design** – Mobile-first, optimized for all devices
- ✅ **Semantic HTML & SEO** – Best practices for search engines
- ✅ **Production-Ready Code** – Clean, organized, and maintainable

## Project Structure

```
portfoliodev/
├── app/
│   ├── api/
│   │   └── contact/
│   │       └── route.ts          # Email API endpoint
│   ├── layout.tsx                # Root layout with Bootstrap & global styles
│   └── page.tsx                  # Home page
├── components/
│   ├── AboutSection.tsx
│   ├── AboutSection.module.scss
│   ├── ContactSection.tsx
│   ├── ContactSection.module.scss
│   ├── Footer.tsx
│   ├── Footer.module.scss
│   ├── HeroSection.tsx
│   ├── HeroSection.module.scss
│   ├── PortfolioSection.tsx
│   ├── PortfolioSection.module.scss
│   ├── StatsSection.tsx
│   └── StatsSection.module.scss
├── styles/
│   └── globals.scss              # Global styles & Bootstrap customization
├── public/
│   └── images/                   # SVG and raster images
├── .env.local.example            # Environment variables template
├── package.json                  # Dependencies
├── tsconfig.json                 # TypeScript configuration
└── next.config.mjs               # Next.js configuration
```

## Installation & Setup

1. **Clone and Install**
   ```bash
   cd portfoliodev
   npm install
   ```

2. **Configure Email (Optional)**
   - Copy `.env.local.example` to `.env.local`
   - Update SMTP credentials for email notifications
   - For Gmail: Use [App Passwords](https://support.google.com/accounts/answer/185833)

3. **Run Development Server**
   ```bash
   npm run dev
   ```
   Open [http://localhost:3000](http://localhost:3000) in your browser.

4. **Build for Production**
   ```bash
   npm run build
   npm start
   ```

## Key Technologies

| Tech | Purpose |
|------|---------|
| **Next.js 14** | Server-side rendering, API routes, optimizations |
| **React 18** | UI component framework |
| **Bootstrap 5** | Responsive grid & utility classes |
| **SCSS Modules** | Scoped component styles |
| **Framer Motion** | React animation library |
| **Font Awesome** | Icon library |
| **Nodemailer** | Email sending |
| **TypeScript** | Type safety |

## Customization Guide

### Update Contact Information
Edit `components/ContactSection.tsx` and `app/api/contact/route.ts`.

### Add Portfolio Projects
Update the `projects` array in `components/PortfolioSection.tsx`.

### Modify Colors & Branding
Edit `styles/globals.scss` for primary colors.

### Replace Placeholder Images
Add your images to `public/images/` and update component imports.

## SEO Optimization

- Semantic HTML structure (header, nav, main, section, article, footer)
- Metadata configured in `app/layout.tsx`
- Mobile-first responsive design
- Optimized images with Next.js Image component
- Clean URL structure with anchor links

## Performance Checklist

- ✅ Image optimization with next/image
- ✅ CSS-in-JS with SCSS Modules (no unused styles)
- ✅ Lazy loading with Framer Motion's `whileInView`
- ✅ Minimal external dependencies
- ✅ Server-side rendering for SEO
- ✅ Optimized font loading

## Deployment

Deploy to **Vercel**, **Netlify**, or any Node.js hosting:

```bash
# Vercel (recommended for Next.js)
vercel deploy

# Or push to GitHub and connect to Vercel/Netlify
git push origin main
```

## Email Setup (Gmail Example)

1. Enable 2-Step Verification on your Google Account
2. Generate [App Password](https://myaccount.google.com/apppasswords)
3. Update `.env.local`:
   ```
   SMTP_USER=your-email@gmail.com
   SMTP_PASS=your-app-password
   ```

## License

MIT — Feel free to use this template for your projects.

---

**Built with ❤️ for modern web development.**
