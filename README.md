# Dream Acquire Builders & Promoters — Website

> **"Building Dreams, Brick by Brick"**

A modern, full-featured real estate website and admin panel for **Dream Acquire Builders & Promoters**, Chennai. Built with React, Tailwind CSS, and TypeScript.

---

## 🏠 About the Project

This platform serves as the official digital presence for Dream Acquire Builders & Promoters, enabling:

- Property discovery across Chennai's prime locations
- Instant lead capture with WhatsApp integration
- A secure admin panel for managing properties, staff, and customer leads

**Office:** L&T Eden Park, Phase 1, Siruseri, Chennai – 603103
**Contact:** +91 8667630701 · +91 8148566357
**Construction Cost:** ₹2,299 per sq ft

---

## ✨ Features

### Frontend
- **Hero property slider** with auto-rotating featured listings
- **Advanced property search** — filter by type, location, BHK, price, and status
- **Property cards** with badges (Dream Acquire, Collab Partner, New Launch, Limited Units, Sold Out)
- **Property detail pages** with image gallery, amenities, and Google Maps link
- **Lead capture modal** — collects name, mobile, and email before opening WhatsApp
- **Save / favourite** properties (persisted locally)
- **Floating WhatsApp & Call buttons** on every page
- **Construction Services** page with full material specifications
- **Payment Plan** — visual construction-linked payment stages
- **Blog** with SEO-optimized real estate articles
- **Location pages** for Porur, Iyyapanthangal, Mangadu, Kattupakkam, Poonamallee, Chrompet, Kundrathur

### Admin Panel
- **Secure login** with role-based access (Super Admin / Admin / Staff)
- **Property management** — add, edit, delete, badge, mark as sold
- **Staff management** — add, edit, enable/disable, delete team members
- **Customer leads dashboard** — view all enquiries with call button and CSV export
- **Dashboard overview** — property snapshot, lead count, availability stats

---

## 🛠 Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend Framework | React 18 |
| Language | TypeScript |
| Styling | Tailwind CSS |
| UI Components | shadcn/ui |
| Build Tool | Vite |
| Routing | React Router |

---

## 🚀 Getting Started

### Prerequisites

- **Node.js** v18 or higher
- **npm** v9 or higher

Install Node.js via nvm:
```sh
curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/v0.39.7/install.sh | bash
nvm install 18
```

### Installation

```sh
# Step 1: Clone the repository
git clone <YOUR_GIT_URL>

# Step 2: Navigate into the project directory
cd <YOUR_PROJECT_NAME>

# Step 3: Install dependencies
npm install

# Step 4: Start the development server
npm run dev
```

The app will be available at `http://localhost:5173`

---

## 🗂 Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── admin/           # Admin panel components
│   ├── property/        # Property cards, detail pages, badges
│   └── ui/              # shadcn/ui base components
├── pages/               # Route-level page components
│   ├── Home.tsx
│   ├── Properties.tsx
│   ├── Construction.tsx
│   ├── Payment.tsx
│   ├── About.tsx
│   ├── Blog.tsx
│   └── Contact.tsx
├── data/                # Seed data for properties, staff, etc.
├── hooks/               # Custom React hooks
├── lib/                 # Utility functions
└── main.tsx             # App entry point
```

---

## 🧪 Available Scripts

```sh
npm run dev        # Start development server with hot-reload
npm run build      # Build for production
npm run preview    # Preview production build locally
npm run lint       # Run ESLint
npm run typecheck  # Run TypeScript type checking
```

---

## 🔐 Admin Panel

Access the admin panel by clicking the **ADMIN** button in the navigation bar.

| Credential | Value |
|-----------|-------|
| Username | `admin` |
| Password | `admin123` |

> ⚠️ Change the default credentials before deploying to production.

### Admin Roles

| Role | Permissions |
|------|------------|
| Super Admin | Full access — all features |
| Admin | Manage properties, view & export leads |
| Staff | Add/edit properties, upload images |

---

## 🏗 Construction Specifications

Materials used in all Dream Acquire projects:

- **Cement:** UltraTech / Coromandel / Dalmia
- **Steel:** ARS Steel / Pulkit TMT
- **Tiles:** KAG / ANUJ Premium
- **Windows:** UPVC with mosquito mesh
- **Wiring:** Finolex (ISI certified)
- **Sanitary:** Parryware
- **Locks:** Godrej
- **Paint:** Asian Paints

---

## 💳 Payment Plan

| Stage | Percentage |
|-------|-----------|
| Booking Advance | 10% |
| Basement Completion | 20% |
| Ground Floor | 20% |
| First Floor | 20% |
| Plastering | 15% |
| Flooring & Plumbing | 10% |
| Final Completion | 5% |

---

## 🌍 Coverage Areas

Properties listed across Chennai's prime corridors:

- Porur
- Iyyapanthangal
- Mangadu
- Kattupakkam
- Poonamallee
- Chrompet
- Kundrathur

---

## 📦 Deployment

### Build for Production

```sh
npm run build
```

Output is generated in the `dist/` folder. Deploy to any static hosting provider:

- **Vercel** — `vercel deploy`
- **Netlify** — drag and drop the `dist/` folder
- **GitHub Pages** — push `dist/` to the `gh-pages` branch

### Custom Domain

To connect a custom domain, configure it in your hosting provider's DNS settings and point it to your deployment URL.

---

## 🔍 SEO Keywords Targeted

- Real estate in Chennai
- Flats near Porur
- Houses in Mangadu
- CMDA approved plots
- Villas in Chrompet
- Duplex houses Chennai
- Construction services Chennai
- Individual houses Poonamallee

---

## 📞 Contact

**Dream Acquire Builders & Promoters**
L&T Eden Park, Phase 1, Siruseri, Chennai – 603103

- 📞 +91 8667630701
- 📞 +91 8148566357
- 💬 [WhatsApp](https://wa.me/918667630701)

---

## 📄 License

© 2025 Dream Acquire Builders & Promoters. All rights reserved.  | Crafted with excellence by Krishzz Techz