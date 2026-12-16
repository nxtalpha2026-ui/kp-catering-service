# Kamalapriya Catering (KP Catering) – Premium 3D Catering Website

A luxury, editorial-style catering website and dynamic management system created for **Kamalapriya Catering (KP Catering)** based in **Kathirkamam, Puducherry**.

> *"We don't just serve food; we make your celebrations more memorable!"*

---

## 🌟 Key Highlights & Design Direction

- **Art-Directed Editorial Aesthetic (NO REPETITIVE CARDS)**:
  - Custom asymmetric layouts, monumental typography, and dynamic full-width photographic spreads.
  - Numbered editorial chapters for catering services (01 Wedding Catering, 02 Birthday Parties, 03 Engagement Functions, 04 Corporate Catering, 05 Housewarming Functions).
  - Editorial masonry food gallery with variable aspect ratios and interactive lightbox.
  - Full-screen cinematic video gallery showcasing actual KP Catering event footage.
  
- **Interactive 3D Experiences (Three.js & WebGL)**:
  - **Hero 3D Spice & Star Canvas**: Real-time floating golden spice pods (star anise, cardamoms, saffron dust) with responsive mouse parallax.
  - **3D Royal Cloche Experience**: Fully rotatable 3D golden banquet cloche with interactive "Lift Cloche" animation, steam particle emissions, and curated South Indian course revelations.

- **Real Business Assets Integrated**:
  - Official high-res KP Catering logo.
  - Authentic KP Catering event photographs (wedding banana leaf feast, tiffin reception, artisanal gulab jamun).
  - 8 real catering event and kitchen videos from Puducherry venues.

- **Direct Booking & Concierge**:
  - Click-to-call: `tel:6374781841`.
  - Direct WhatsApp integration with pre-formatted enquiry messages (`https://wa.me/916374781841`).
  - Interactive Enquiry Form with guest count slider, event type selection, and date picker.
  - Embedded Google Map for Kathirkamam, Puducherry – 605009 (Next to Daily Needs).

---

## 🔐 Admin Dashboard (`/admin`)

A secure management console allowing the business owner to update all website content without writing code.

- **Admin URL**: `http://localhost:3000/admin`
- **Default Credentials**:
  - **Username / Email**: `admin@kamalapriya.com` (or `admin`)
  - **Password**: `kpcatering2026!`
  - *(Convenient "Fill Demo Credentials" button available on login screen)*

### Admin Capabilities:
1. **Dashboard Overview**: Metrics on services, photos, videos, and real-time customer bookings.
2. **Website CMS**: Update business name, phone, WhatsApp, address, landmark, hero headlines, tagline, and About Us narrative.
3. **Services Management**: Add, edit, delete, reorder services, and upload service photos.
4. **Photo Gallery Management**: Upload new images, categorize into 8 categories, edit captions, and set featured items.
5. **Video Gallery Management**: Upload direct MP4 videos or link YouTube embeds.
6. **Enquiry Management**: Track incoming customer requests, update statuses (`new`, `contacted`, `confirmed`, `completed`, `archived`), and reply with 1-click WhatsApp messaging directly to the customer.

---

## 🛠️ Technology Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS with custom luxury typography (Cinzel, Cormorant Garamond, Plus Jakarta Sans)
- **3D & Graphics**: Three.js, WebGL Canvas
- **Icons**: Lucide React
- **Celebration Animations**: Canvas Confetti
- **Storage & Database**: File-backed atomic JSON database (`data/db.json`) with automated initial seed and `/api/upload` endpoint for uploads in `public/uploads/`.

---

## 🚀 Getting Started

### Development
```bash
npm install
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) in your browser.

### Production Build & Run
```bash
npm run build
npm start
```

---

## 📍 Business Location

- **Business Name**: Kamalapriya Catering
- **Brand Name**: KP Catering
- **Address**: No. 7, Kamarajar Street, Kathirkamam, Puducherry – 605009
- **Landmark**: Next to Daily Needs
- **Booking & Enquiry Phone**: 6374781841
- **WhatsApp**: 6374781841
