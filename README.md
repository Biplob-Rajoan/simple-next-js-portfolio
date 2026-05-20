# 🚀 Personal Portfolio — Full Stack Next.js

A modern, minimal, and fully CMS-powered personal portfolio built with **Next.js 14**, **TypeScript**, **Tailwind CSS**, **MongoDB**, and **Cloudinary**.

---

## ✨ Features

- **Minimal & Professional Design** — Clean white/black palette, large typography, plenty of whitespace
- **Dark / Light Mode** — Persistent theme toggle via `next-themes`
- **Admin Dashboard** — Full CMS experience: add/edit/delete projects, blogs, skills, services, testimonials
- **Rich Text Editor** — Tiptap-powered editor for blog posts and project descriptions
- **Image Uploads** — Direct Cloudinary integration from the dashboard
- **Contact Form** — SMTP email delivery + MongoDB message storage
- **SEO Optimized** — Dynamic metadata, Open Graph, sitemap, robots.txt
- **Smooth Animations** — Framer Motion page transitions and scroll reveals
- **Fully Responsive** — Mobile-first, works perfectly on all screen sizes
- **Fast** — Server components, lazy loading, Next.js image optimization

---

## 📁 Folder Structure

```
src/
├── app/
│   ├── page.tsx                        # Homepage
│   ├── layout.tsx                      # Root layout
│   ├── sitemap.ts                      # Dynamic sitemap
│   ├── robots.ts                       # SEO robots
│   ├── not-found.tsx                   # 404 page
│   ├── public-pages/
│   │   ├── about/page.tsx
│   │   ├── projects/
│   │   │   ├── page.tsx
│   │   │   └── [slug]/page.tsx
│   │   ├── skills/page.tsx
│   │   ├── services/page.tsx
│   │   ├── blog/
│   │   │   ├── page.tsx
│   │   │   └── [slug]/page.tsx
│   │   └── contact/page.tsx
│   ├── admin/
│   │   ├── login/page.tsx
│   │   └── dashboard/
│   │       ├── layout.tsx              # Auth-protected layout
│   │       ├── page.tsx                # Overview / analytics
│   │       ├── projects/
│   │       ├── blogs/
│   │       ├── skills/
│   │       ├── services/
│   │       ├── testimonials/
│   │       └── messages/
│   └── api/
│       ├── auth/[...nextauth]/
│       ├── projects/ (+ [id]/)
│       ├── blogs/ (+ [id]/)
│       ├── skills/ (+ [id]/)
│       ├── services/ (+ [id]/)
│       ├── testimonials/ (+ [id]/)
│       ├── contact/ (+ messages/ + messages/[id]/)
│       ├── upload/
│       └── setup/                      # One-time admin seed (delete after use!)
├── components/
│   ├── layout/         Navbar, Footer, PublicLayout
│   ├── sections/       HeroSection, FeaturedProjects, etc.
│   ├── admin/          Sidebar, forms, tables, managers
│   └── ui/             Reveal, ThemeProvider, SessionProvider
├── lib/
│   ├── db.ts           MongoDB connection
│   ├── models.ts       All Mongoose models
│   ├── auth.ts         NextAuth config
│   └── utils.ts        Helpers
├── types/
│   └── index.ts        TypeScript types
└── styles/
    └── globals.css     Design tokens + global styles
```

---

## 🛠 Tech Stack

| Layer       | Technology                        |
|-------------|-----------------------------------|
| Framework   | Next.js 14 (App Router)           |
| Language    | TypeScript                        |
| Styling     | Tailwind CSS + CSS Variables      |
| Animation   | Framer Motion                     |
| Database    | MongoDB via Mongoose              |
| Auth        | NextAuth.js (Credentials)         |
| Images      | Cloudinary                        |
| Editor      | Tiptap (rich text)                |
| Email       | Nodemailer (SMTP)                 |
| Forms       | React Hook Form + Zod             |
| Toasts      | react-hot-toast                   |
| Deployment  | Vercel                            |

---

## 🚀 Getting Started

### 1. Install dependencies

```bash
npm install
```

### 2. Set up environment variables

Copy `.env.example` to `.env.local` and fill in your values:

```bash
cp .env.example .env.local
```

**Required variables:**

```env
# MongoDB Atlas connection string
MONGODB_URI=mongodb+srv://...

# NextAuth (generate secret: openssl rand -base64 32)
NEXTAUTH_URL=http://localhost:3000
NEXTAUTH_SECRET=your-secret

# Admin credentials for first setup
ADMIN_EMAIL=admin@example.com
ADMIN_PASSWORD=StrongPassword123!

# Cloudinary (from cloudinary.com dashboard)
NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME=your-cloud
CLOUDINARY_API_KEY=your-key
CLOUDINARY_API_SECRET=your-secret

# SMTP email (Gmail example)
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=you@gmail.com
SMTP_PASS=your-app-password
SMTP_FROM=Your Name <you@gmail.com>
CONTACT_EMAIL=you@gmail.com

# Site
NEXT_PUBLIC_SITE_URL=http://localhost:3000
```

### 3. Create admin user

Start the dev server, then visit:

```
http://localhost:3000/api/setup
```

This creates your admin account using `ADMIN_EMAIL` and `ADMIN_PASSWORD`.
**⚠️ Delete or protect `/src/app/api/setup/route.ts` after this!**

### 4. Run development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to see the portfolio.
Open [http://localhost:3000/admin/login](http://localhost:3000/admin/login) for the dashboard.

---

## 📝 Updating Page Routes

> **Note:** The pages are in `src/app/public-pages/` but the routes show as `/about`, `/projects`, etc.
> To enable clean URLs, add this `next.config.js` rewrite OR move the folders into `src/app/`:

**Option A — Rewrites in next.config.js** (already set up):
```js
async rewrites() {
  return [
    { source: '/about', destination: '/public-pages/about' },
    { source: '/projects', destination: '/public-pages/projects' },
    // etc.
  ]
}
```

**Option B — Move folders** (simpler):
Rename `src/app/public-pages/about` → `src/app/about` and repeat for all public pages.

---

## 🎨 Customization

### Changing colors
Edit CSS variables in `src/styles/globals.css`:
```css
:root {
  --color-accent: #1a1917;  /* primary button / highlight color */
  /* ... */
}
```

### Updating personal info
1. Edit static content in the components directly (hero text, social links, etc.)
2. Or use the admin dashboard for dynamic content (projects, skills, etc.)
3. Update `src/app/layout.tsx` for SEO metadata defaults

### Fonts
Replace the Google Fonts import in `globals.css` and update `tailwind.config.ts`.

---

## 🚢 Deploying to Vercel

### 1. Push to GitHub

```bash
git init
git add .
git commit -m "Initial commit"
git remote add origin https://github.com/yourusername/portfolio
git push -u origin main
```

### 2. Import to Vercel

1. Go to [vercel.com](https://vercel.com) → New Project
2. Import your GitHub repository
3. Add all environment variables from `.env.local`
4. Set `NEXTAUTH_URL` to your Vercel URL (e.g. `https://yourname.vercel.app`)
5. Deploy!

### 3. MongoDB Atlas setup

1. Create a free cluster at [mongodb.com/atlas](https://www.mongodb.com/atlas)
2. Create a database user and get the connection string
3. Add `0.0.0.0/0` to IP whitelist (or Vercel's IP ranges)

### 4. Cloudinary setup

1. Sign up at [cloudinary.com](https://cloudinary.com)
2. Get your Cloud Name, API Key, and API Secret from the dashboard
3. Add them to your environment variables

---

## 📊 Admin Dashboard

Access at `/admin/login` with your admin credentials.

| Section      | Features                                          |
|--------------|---------------------------------------------------|
| Overview     | Stats for all content types + recent messages     |
| Projects     | CRUD, cover image upload, featured toggle, status |
| Blog         | CRUD, rich text editor, cover image, tags         |
| Skills       | Add/edit/delete with proficiency levels           |
| Services     | CRUD with icon picker                             |
| Testimonials | CRUD with star ratings, featured toggle           |
| Messages     | Read/reply/delete contact form submissions        |

---

## 🔒 Security Notes

- Admin routes are protected by NextAuth session checks
- API routes validate session on all write operations
- Contact form includes basic spam protection (message length limit)
- File uploads are restricted to images, max 5MB
- NEVER commit `.env.local` to version control

---

## 📄 License

MIT — free to use for personal and commercial projects.
