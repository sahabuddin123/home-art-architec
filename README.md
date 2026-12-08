# Home Art Architects (হোম আর্ট আর্কিটেক্টস্) — Enterprise Full-Stack Platform

> **"Today's work, Tomorrow's Heritage"**
> Architectural & Civil Engineering Consultancy Platform built for **Engr. Rezaul Hoque** (`IDEB NO: 57239`), Paura Bipani Bitan (3rd Floor), D.B. Road, Chowmuhani, Begumganj, Noakhali.

---

## Enterprise Infrastructure & Stack

- **Database**: **PostgreSQL 18 (`pgsql`)** (`127.0.0.1:5432`, database: `home_art`) with UUID primary keys and composite partial-ready query indexes.
- **Cache, Sessions & Queue**: **Redis (`predis`)** (`127.0.0.1:6379`) with versioned cache-generation invalidation (`CmsCacheService`) — every save in the Admin Panel immediately flushes & bumps Redis cache so public pages reflect updates instantaneously.
- **Backend**: **Laravel 12 REST API + Sanctum** (`backend/`)
- **Frontend**: **Next.js 16 App Router + TypeScript + Tailwind CSS v4** (`frontend/`)

---

## 13-Module Dynamic Enterprise Admin CMS (`/admin`)

100% of the public website is dynamically driven from PostgreSQL + Redis and editable inside `/admin`:

1. **Overview & Infrastructure**: Live PostgreSQL 18 version, Redis connection & memory monitor, cache generation counter, 1-click **Flush Redis Cache**, and Pixel/CAPI event metrics.
2. **Client Leads CRM**: Status pipeline (`new`, `contacted`, `site_visit`, `converted`, `archived`), search/filter, 1-click WhatsApp reply, and **CSV Export**.
3. **Brand, Hero & Contact**: Live editor for Top Offer Announcement Banner, Homepage Hero Headlines/Subtitles/3D Image, Brand Name (`bn`/`en`), Founder Profile (`IDEB #57239`), Office Address, Phones, Emails, and 4 Homepage Counter Stats.
4. **14+ Services Manager**: Full bilingual Create, Edit, Active/Hidden toggle & Delete for all architectural & engineering services.
5. **Portfolio Projects & Case Studies**: Create, Edit, Delete, and **Direct Secure Photo Upload** for 3D renders and site supervision case studies.
6. **Design Packages & 6-Stage NRB Workflow**: Edit per-sq.ft pricing tiers, "Most Popular" highlights, and the 6-step engineering delivery roadmap.
7. **BOQ Calculator Engine Rates**: Dynamically adjust Bangladesh market construction rates (`Standard`, `Premium`, `Luxury` BDT/Sq.Ft, Pile/Footing adders, Rebar `kg/sq.ft`, Cement `bags/sq.ft`).
8. **Engineering Insights Blog**: Bilingual technical articles (`TechArticle` JSON-LD) Create, Edit & Delete.
9. **Client & NRB Testimonials**: Manage local landowner & expatriate (`NRB Client` badge) reviews.
10. **AEO FAQs Schema Manager**: Manage `FAQPage` JSON-LD questions & answers in Bengali & English.
11. **Secure Media Upload Library**: Magic-byte verified image uploader (`JPG`, `PNG`, `WebP` only; SVG blocked against stored XSS) with 1-click URL copy.
12. **GA4, GTM & Facebook Pixel + Meta CAPI**: Manage GTM, GA4, Meta Pixel ID, and encrypted server-side Meta Conversions API token with `event_id` deduplication.
13. **Security & Audit Logs**: Update admin password, revoke other device Sanctum tokens, and inspect the immutable IP-stamped PostgreSQL `admin_audit_logs` trail.

---

## Security Hardening Implemented

- **Brute-Force Account Lockout**: Automatic 15-minute account lock after 5 consecutive failed login attempts + IP audit logging (`423 Locked`).
- **Expiring Scoped Sanctum Tokens**: 12-hour token expiration (`admin:*` ability) + multi-device session revocation.
- **Strict HTTP Security Headers**: `Content-Security-Policy`, `X-Content-Type-Options: nosniff`, `X-Frame-Options: DENY`, `Referrer-Policy`, `Permissions-Policy`, `Cross-Origin-Opener-Policy`, and HSTS on HTTPS.
- **Anti-Bot Honeypot + Rate Throttling**: Hidden honeypot trap (`website_hp`) on public lead forms + strict per-minute IP throttling (`6/min` admin login, `12/min` lead submission).
- **Upload Magic-Byte Verification & XSS Sanitization**: Server-side `strip_tags` sanitization, strict MIME + `getimagesize()` binary verification, and zero SVG execution risk.

---

## Running All 3 Services Locally

### 1. Redis Server (`127.0.0.1:6379`)
```powershell
c:\wamp64\www\home-art\.redis-bin\redis-server.exe c:\wamp64\www\home-art\.redis-bin\redis.windows.conf --bind 127.0.0.1 --port 6379
```

### 2. Laravel PostgreSQL + Redis API (`http://127.0.0.1:8000`)
```powershell
cd c:\wamp64\www\home-art\backend
php artisan serve --host=127.0.0.1 --port=8000
```

### 3. Next.js Frontend (`http://localhost:3000`)
```powershell
cd c:\wamp64\www\home-art\frontend
npx next start -p 3000
```

- **Bengali Public Site**: `http://localhost:3000/bn`
- **English Public Site**: `http://localhost:3000/en`
- **Enterprise Admin Panel**: `http://localhost:3000/admin`
  - **Email**: `rezaul@homeartarchitects.com`
  - **Initial Password**: `HomeArt@57239!` *(Changeable directly inside Admin → Security & Audit Logs)*
