# Sakthi Dental Clinic — Full-Stack Web Application

**Live Demo:** [https://sakthidental-clinic.vercel.app](https://sakthidental-clinic.vercel.app)

A modern, responsive healthcare website built for **Sakthi Dental Clinic** (Hosur, Tamil Nadu), specializing in dental care for women, children, families, and senior citizens. Developed as part of the **ShadowFox Full Stack Development Internship** (December 2026).

## Features

- **Home Page (`/`)**: Hero section with *Fix an Appointment* & *Emergency Dental Support* CTAs, welcome assurance banner, 4 *Why Choose Us* pillars, 6 core treatment previews, patient testimonials, and 5 clinic facility highlights.
- **About Us (`/about`)**: Dr. Anupriya’s profile, clinic Vision & Mission, and a dynamic team roster of **9 specialist doctors** served from MongoDB.
- **Treatments Catalog (`/treatments`)**: **15 dental treatments** across **5 categories** (*General, Cosmetic, Restorative, Orthodontics, Specialized*) with live category tabs, search bar, result counter, empty-state reset, expandable *Read More / Show Less* panels, URL-hash deep-linking with highlight animation, and image fallback handling.
- **FAQs (`/faq`)**: **14 patient FAQs** loaded from MongoDB inside a searchable Bootstrap accordion with *Expand All / Collapse All* controls.
- **Appointment Booking Modal**: Accessible globally from CTA buttons with treatment pre-selection, client-side validation, async `fetch` submission to `POST /appointments`, and an in-modal confirmation screen.
- **Contact Us (`/contact`)**: Two-column responsive layout with a validated inquiry form (`POST /contact` with dual client-side and Mongoose validation) and clinic contact details.
- **Privacy Policy (`/privacy`)**: Structured, mobile-friendly privacy policy page.
- **UX, Accessibility & SEO**: Mobile-first Bootstrap 5 layout, sticky header scroll shadow, auto-closing mobile drawer, `IntersectionObserver` scroll-reveal animations (`prefers-reduced-motion` aware), back-to-top button, ARIA attributes, `:focus-visible` outlines, and OpenGraph / Twitter / SEO meta tags.

## Tech Stack

- **Backend:** Node.js (CommonJS), Express.js `v5.3.0`
- **Templating:** EJS `v7.0.2` with `ejs-mate` `v4.0.0` layouts and reusable partials
- **Database:** MongoDB + Mongoose `v9.13.4`
- **Frontend:** HTML5, CSS3 (custom design tokens), Bootstrap `5.3.2`, Bootstrap Icons `1.11.3`, Google Fonts (*Fraunces* & *Plus Jakarta Sans*), Vanilla JavaScript (Fetch API)

## Project Structure

```text
Sakthi_Dental _Clinic/
├── app.js                          # Express 5 server, routes & middleware (port 8080)
├── controllers/
│   └── contactController.js        # Modular contact inquiry handler
├── docs/
│   ├── Internship_Final_Report.pdf # ShadowFox internship final report
│   └── Task_Presentation.pdf       # 12-slide project task presentation
├── init/
│   ├── data.js                     # Seed data (clinic info, doctors, treatments, FAQs)
│   └── index.js                    # MongoDB database seeder
├── models/
│   ├── appointment.js              # Appointment booking schema
│   ├── contact.js                  # Contact inquiry schema (email & phone validation)
│   ├── doctor.js                   # Doctor profile schema
│   ├── faq.js                      # FAQ schema
│   └── treatment.js                # Treatment schema + category/query helpers
├── public/
│   ├── assets/                     # Logo, banners, icons & treatment images
│   ├── css/style.css               # Custom responsive stylesheet & color palette
│   └── js/script.js                # Client-side validation, filtering & UI interactions
├── views/
│   ├── includes/                   # navbar, footer, appointmentModal partials
│   ├── layouts/boilerplate.ejs     # Shared HTML head, SEO meta tags & layout shell
│   └── pages/                      # index, about, treatments, faq, contact, privacy
└── package.json
```

## Routes

| Method | Route | Description |
| --- | --- | --- |
| `GET` | `/` | Home page |
| `GET` | `/about` | About Us & specialist doctors (from MongoDB) |
| `GET` | `/treatments` | Filterable catalog of 15 treatments (from MongoDB) |
| `GET` | `/faq` | Searchable accordion of 14 FAQs (from MongoDB) |
| `GET` | `/contact` | Contact form & clinic contact information |
| `GET` | `/privacy` | Privacy Policy page |
| `POST` | `/appointments` | Persist an appointment booking request |
| `POST` | `/contact` | Persist a contact inquiry |

## Getting Started

### Prerequisites
- [Node.js](https://nodejs.org/)
- Local [MongoDB](https://www.mongodb.com/) running at `mongodb://127.0.0.1:27017/sakthiDental`

### Setup & Run

```bash
# 1. Install dependencies
npm install

# 2. Seed the MongoDB database (doctors, treatments, FAQs)
node init/index.js

# 3. Start the Express server
node app.js
```

Open `http://localhost:8080` in your browser.

## Internship Documents

- **[Live Website (Vercel)](https://sakthidental-clinic.vercel.app)** — Deployed production app.
- **[Internship Final Report (PDF)](https://github.com/rriitp/Sakthi_Dental_Clinic/blob/main/docs/Internship_Final_Report.pdf)** — Detailed 2-page report covering objectives, implementation, learning outcomes, challenges, and conclusion.
- **[Task Presentation (PDF)](https://github.com/rriitp/Sakthi_Dental_Clinic/blob/main/docs/Task_Presentation.pdf)** — 12-slide presentation covering project architecture, tech stack, database schemas, interactive flows, UX/SEO, and clinic visuals.

## Author

- **Rahul Raj** — Full Stack Developer | IIT Patna  
- **Internship:** ShadowFox (December 1st – December 31st, 2026)  
- **Mentor:** Mr. Dharshan
