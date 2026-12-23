# Vaishnavi Academy — Technical Documentation

**Version:** 1.0.0
**Last Updated:** December 2026
**Author:** M. Swarnalata Brundavani — Vaishnavi Academy

---

## Table of Contents

1. [Project Overview](#1-project-overview)
2. [Technology Stack](#2-technology-stack)
3. [Architecture Overview](#3-architecture-overview)
4. [Project Structure](#4-project-structure)
5. [Prerequisites & Environment Setup](#5-prerequisites--environment-setup)
6. [Backend — Spring Boot](#6-backend--spring-boot)
   - [Configuration](#61-configuration)
   - [Data Models](#62-data-models)
   - [Repositories](#63-repositories)
   - [Services](#64-services)
   - [Controllers & REST API](#65-controllers--rest-api)
   - [Data Initializer](#66-data-initializer)
   - [Exception Handling](#67-exception-handling)
   - [CORS Configuration](#68-cors-configuration)
7. [Frontend — React](#7-frontend--react)
   - [Configuration Files](#71-configuration-files)
   - [Routing](#72-routing)
   - [Pages](#73-pages)
   - [Components](#74-components)
   - [Utilities](#75-utilities)
   - [TypeScript Types](#76-typescript-types)
   - [Styling System](#77-styling-system)
8. [MongoDB Database](#8-mongodb-database)
9. [REST API Reference](#9-rest-api-reference)
10. [Running the Application](#10-running-the-application)
11. [Build for Production](#11-build-for-production)
12. [Environment Variables](#12-environment-variables)
13. [Data Seeding](#13-data-seeding)
14. [Design System](#14-design-system)
15. [Feature Reference](#15-feature-reference)
16. [Troubleshooting](#16-troubleshooting)

---

## 1. Project Overview

Vaishnavi Academy is a full-stack web application for expert language training services offered by M. Swarnalata Brundavani. The platform serves as a lead-generation and information portal covering:

- **IELTS, PTE, CELPIP** — English proficiency courses for Australian immigration and education
- **NAATI CCL Hindi & Telugu** — NAATI Credentialed Community Language certification training (adds 5 PR points)
- **Spoken Hindi** — Conversational Hindi for all skill levels

**Business Goals:**
- Capture leads via "Book Free Demo" / enquiry forms throughout the site
- Establish trainer credibility through rich about/bio content
- Display service cards, pricing, and stats in a visually compelling format
- Provide study resources to attract organic traffic

**Trainer:** M. Swarnalata Brundavani (Vaishnavi)
**Contact:** +91 79894 85645
**Delivery:** Online via Google Meet

---

## 2. Technology Stack

| Layer | Technology | Version |
|-------|-----------|---------|
| Backend Framework | Spring Boot | 3.2.5 |
| Language (Backend) | Java | 17 |
| Build Tool | Maven | 3.x |
| Database | MongoDB | 6.x (local) |
| Spring Data | Spring Data MongoDB | Included in Boot 3.2.5 |
| Validation | Spring Boot Validation (Jakarta) | Included |
| Boilerplate Reduction | Lombok | Latest |
| Frontend Framework | React | 18.2.0 |
| Language (Frontend) | TypeScript | 5.4.5 |
| Build Tool (Frontend) | Vite | 5.2.8 |
| Styling | Tailwind CSS | 3.4.3 |
| Animation | Framer Motion | 11.1.7 |
| HTTP Client | Axios | 1.6.8 |
| Charts | Recharts | 2.12.3 |
| Icons | Lucide React | 0.368.0 |
| Animated Counters | react-countup | 6.5.3 |
| Intersection Observer | react-intersection-observer | 9.8.1 |
| Toast Notifications | react-hot-toast | 2.4.1 |
| Routing | React Router DOM | 6.22.3 |

---

## 3. Architecture Overview

```
┌─────────────────────────────────────────────────────────┐
│                     Browser (Port 5173)                  │
│                   React + TypeScript SPA                  │
│         Vite Dev Server with /api proxy → :8080          │
└──────────────────────────┬──────────────────────────────┘
                           │ HTTP REST (via Axios)
                           ▼
┌─────────────────────────────────────────────────────────┐
│                 Spring Boot API (Port 8080)              │
│                                                          │
│  Controller → Service → Repository → MongoDB Driver     │
│                                                          │
│  CORS: Allow localhost:5173, localhost:3000              │
└──────────────────────────┬──────────────────────────────┘
                           │ Spring Data MongoDB
                           ▼
┌─────────────────────────────────────────────────────────┐
│              MongoDB (localhost:27017)                    │
│              Database: vaishnavi_academy                  │
│                                                          │
│  Collections:                                            │
│    services  |  enquiries  |  resources  |  stats        │
└─────────────────────────────────────────────────────────┘
```

**Request Flow:**
1. User interacts with React SPA in browser
2. Axios sends request to `/api/*` (relative URL)
3. Vite dev-server proxy forwards to `http://localhost:8080/api/*`
4. Spring Boot controller receives request, delegates to service
5. Service applies business logic, calls repository
6. Repository interacts with MongoDB via Spring Data
7. Response flows back through the chain as JSON
8. React updates UI state and re-renders

---

## 4. Project Structure

```
vaishnavi-academy/
│
├── backend/                                    Spring Boot application
│   ├── pom.xml                                 Maven build descriptor
│   └── src/
│       └── main/
│           ├── java/com/vaishnavi/academy/
│           │   ├── VaishnaviAcademyApplication.java   Entry point
│           │   ├── DataInitializer.java                DB seed on startup
│           │   ├── config/
│           │   │   ├── CorsConfig.java                 CORS filter
│           │   │   └── GlobalExceptionHandler.java     Error handling
│           │   ├── model/
│           │   │   ├── CourseService.java               MongoDB document
│           │   │   ├── Enquiry.java                    MongoDB document
│           │   │   ├── Resource.java                   MongoDB document
│           │   │   ├── SiteStats.java                  MongoDB document
│           │   │   ├── Pricing.java                    Embedded object
│           │   │   ├── YearlyData.java                 Embedded object
│           │   │   └── CourseEnrollment.java           Embedded object
│           │   ├── repository/
│           │   │   ├── CourseServiceRepository.java
│           │   │   ├── EnquiryRepository.java
│           │   │   ├── ResourceRepository.java
│           │   │   └── SiteStatsRepository.java
│           │   ├── service/
│           │   │   ├── CourseServiceService.java
│           │   │   ├── EnquiryService.java
│           │   │   └── ResourceService.java
│           │   └── controller/
│           │       ├── CourseServiceController.java    GET /api/services
│           │       ├── EnquiryController.java          POST /api/enquiries
│           │       ├── ResourceController.java         GET /api/resources
│           │       └── StatsController.java            GET /api/stats
│           └── resources/
│               └── application.properties
│
└── frontend/                                   React application
    ├── index.html                              HTML entry point
    ├── package.json
    ├── vite.config.ts                          Vite + proxy config
    ├── tailwind.config.js                      Design tokens
    ├── postcss.config.js
    ├── tsconfig.json
    ├── tsconfig.node.json
    └── src/
        ├── main.tsx                            React root mount
        ├── App.tsx                             Router + layout shell
        ├── index.css                           Global styles + Tailwind
        ├── types/
        │   └── index.ts                        TypeScript interfaces
        ├── utils/
        │   ├── api.ts                          Axios instance + API fns
        │   └── icons.ts                        Lucide icon registry
        ├── components/
        │   ├── Navbar.tsx                      Sticky nav + mobile menu
        │   ├── Footer.tsx                      Site footer
        │   ├── HeroSection.tsx                 Homepage hero
        │   ├── ServiceCard.tsx                 Course card (Core style)
        │   ├── StatsSection.tsx                Dashboard charts + counters
        │   ├── EnquiryModal.tsx                Lead capture modal
        │   └── WhatsAppButton.tsx              Floating WhatsApp CTA
        └── pages/
            ├── Home.tsx                        /
            ├── TestPrep.tsx                    /test-prep
            ├── ServiceDetail.tsx               /test-prep/:slug
            ├── Resources.tsx                   /resources
            ├── Contact.tsx                     /contact
            └── About.tsx                       /about
```

---

## 5. Prerequisites & Environment Setup

### Required Software

| Software | Minimum Version | Purpose |
|----------|----------------|---------|
| Java JDK | 17 | Backend runtime |
| Apache Maven | 3.6+ | Backend build |
| Node.js | 18+ | Frontend runtime |
| npm | 9+ | Frontend package manager |
| MongoDB Community | 6.0+ | Database |

### Install MongoDB (Windows)

1. Download MongoDB Community Server from mongodb.com
2. Install with default settings
3. MongoDB runs as a Windows Service on port 27017 by default
4. Verify: `mongosh --eval "db.adminCommand('ping')"`

### Verify Java

```bash
java -version
# Should output: openjdk version "17.x.x"

mvn -version
# Should output: Apache Maven 3.x.x
```

### Verify Node

```bash
node -v   # v18.x.x or higher
npm -v    # 9.x.x or higher
```

---

## 6. Backend — Spring Boot

### 6.1 Configuration

**File:** `backend/src/main/resources/application.properties`

```properties
server.port=8080

spring.data.mongodb.host=localhost
spring.data.mongodb.port=27017
spring.data.mongodb.database=vaishnavi_academy

spring.jackson.serialization.write-dates-as-timestamps=false
spring.jackson.default-property-inclusion=non_null

logging.level.com.vaishnavi=DEBUG
```

**Key settings:**
- `server.port=8080` — API listens on port 8080
- `spring.data.mongodb.database=vaishnavi_academy` — MongoDB database name (auto-created)
- `write-dates-as-timestamps=false` — dates serialized as ISO-8601 strings
- `non_null` — null fields are excluded from JSON responses

---

### 6.2 Data Models

#### `CourseService` — MongoDB Document

```java
@Document(collection = "services")
public class CourseService {
    @Id               String id;
    String            name;             // "IELTS Training"
    @Indexed(unique=true)
    String            slug;             // "ielts-training"
    String            category;         // "English Proficiency"
    String            description;      // Long description
    String            shortDescription; // Card blurb
    String            icon;             // Lucide icon name
    String            colorFrom;        // Hex gradient start "#1e3a8a"
    String            colorTo;          // Hex gradient end "#3b82f6"
    List<String>      features;         // What you'll learn
    List<String>      highlights;       // Key selling points
    Pricing           pricing;          // Embedded pricing object
    String            duration;         // "8 Weeks"
    int               sortOrder;        // Display order
}
```

#### `Pricing` — Embedded Object

```java
public class Pricing {
    double oneOnOne;  // e.g. 15000.0
    double group;     // e.g. 8000.0
}
```

#### `Enquiry` — MongoDB Document

```java
@Document(collection = "enquiries")
public class Enquiry {
    @Id           String id;
    @NotBlank     String name;      // Full name
    @Email        String email;
    @Pattern      String phone;     // 7-15 digit phone
    @NotBlank     String service;   // Course name
    @NotBlank     String mode;      // "1-on-1" | "group"
    String        message;          // Optional
    String        status;           // "pending" (default)
    LocalDateTime createdAt;        // Set by service on save
}
```

#### `Resource` — MongoDB Document

```java
@Document(collection = "resources")
public class Resource {
    @Id           String id;
    String        title;
    String        description;
    String        type;       // "Guide" | "Vocabulary" | "Technique" etc.
    String        category;   // "IELTS" | "NAATI" | "PTE" etc.
    String        icon;       // Lucide icon name
    String        url;
    boolean       free;       // true = free, false = premium
    LocalDateTime createdAt;
}
```

#### `SiteStats` — MongoDB Document

```java
@Document(collection = "stats")
public class SiteStats {
    @Id                       String id = "main";  // Singleton document
    int                       totalStudents;         // 500
    int                       totalCourses;          // 6
    int                       yearsOfExpertise;      // 23
    int                       successRate;           // 95
    List<YearlyData>          yearlyData;            // For bar chart
    List<CourseEnrollment>    courseEnrollments;     // For pie chart
}
```

#### `YearlyData` & `CourseEnrollment` — Embedded Objects

```java
public class YearlyData {
    int year;      // 2019
    int students;  // 42
}

public class CourseEnrollment {
    String course;  // "IELTS"
    int    count;   // 185
    String color;   // "#3b82f6" (chart colour)
}
```

---

### 6.3 Repositories

All repositories extend `MongoRepository<T, String>` providing CRUD out of the box.

| Repository | Custom Methods |
|-----------|----------------|
| `CourseServiceRepository` | `findBySlug(slug)`, `findByCategory(cat)`, `findAllByOrderBySortOrderAsc()` |
| `EnquiryRepository` | `findAllByOrderByCreatedAtDesc()`, `findByStatus(status)` |
| `ResourceRepository` | `findByCategory(cat)`, `findAllByOrderByCreatedAtDesc()` |
| `SiteStatsRepository` | Inherited only (`findById("main")`) |

---

### 6.4 Services

**`CourseServiceService`**
```
getAllServices()          → List<CourseService> (sorted by sortOrder)
getServiceBySlug(slug)   → Optional<CourseService>
getServicesByCategory()  → List<CourseService>
```

**`EnquiryService`**
```
submitEnquiry(enquiry)        → sets createdAt + status="pending", saves
getAllEnquiries()              → sorted by createdAt DESC
getEnquiriesByStatus(status)  → filtered list
```

**`ResourceService`**
```
getAllResources()             → sorted by createdAt DESC
getResourcesByCategory(cat)  → filtered list
getResourceById(id)          → Optional<Resource>
```

---

### 6.5 Controllers & REST API

#### `CourseServiceController` — `GET /api/services`

```
GET  /api/services              → List all services (sortOrder ASC)
GET  /api/services?category=X   → Filter by category
GET  /api/services/{slug}        → Single service by slug
```

#### `EnquiryController` — `/api/enquiries`

```
POST /api/enquiries             → Submit enquiry (validated)
GET  /api/enquiries             → All enquiries (admin use)
GET  /api/enquiries?status=X    → Filter by status
```

**POST body (required fields):**
```json
{
  "name":    "Priya Sharma",
  "email":   "priya@email.com",
  "phone":   "+91 98765 43210",
  "service": "NAATI CCL Hindi",
  "mode":    "1-on-1",
  "message": "Optional message"
}
```

**POST response (201):**
```json
{
  "success": true,
  "message": "Thank you! We will contact you within 24 hours.",
  "id": "mongo-generated-id"
}
```

#### `ResourceController` — `GET /api/resources`

```
GET  /api/resources              → All resources (createdAt DESC)
GET  /api/resources?category=X   → Filter by category
GET  /api/resources/{id}          → Single resource
```

#### `StatsController` — `GET /api/stats`

```
GET  /api/stats    → Returns the singleton SiteStats document
```

---

### 6.6 Data Initializer

**File:** `DataInitializer.java` implements `CommandLineRunner`.

Runs automatically at every application startup. Each seed method is **idempotent** — it checks if data exists before inserting:

```java
if (serviceRepo.count() > 0) return;  // Skip if already seeded
```

**Seeded data:**

| Collection | Documents |
|-----------|-----------|
| `services` | 6 course documents |
| `resources` | 8 resource documents |
| `stats` | 1 singleton stats document |

**Services seeded:**

| Name | Slug | Category | 1-on-1 Price | Group Price |
|------|------|----------|-------------|------------|
| IELTS Training | `ielts-training` | English Proficiency | ₹15,000 | ₹8,000 |
| PTE Academic | `pte-training` | English Proficiency | ₹14,000 | ₹7,500 |
| CELPIP Training | `celpip-training` | English Proficiency | ₹16,000 | ₹9,000 |
| NAATI CCL Hindi | `naati-ccl-hindi` | NAATI CCL | ₹18,000 | ₹10,000 |
| NAATI CCL Telugu | `naati-ccl-telugu` | NAATI CCL | ₹18,000 | ₹10,000 |
| Spoken Hindi | `spoken-hindi` | Language Learning | ₹12,000 | ₹6,000 |

---

### 6.7 Exception Handling

**File:** `GlobalExceptionHandler.java` (`@RestControllerAdvice`)

| Exception | HTTP Status | Response |
|-----------|------------|---------|
| `MethodArgumentNotValidException` | 400 | `{ "success": false, "errors": { "field": "message" } }` |
| `Exception` (catch-all) | 500 | `{ "success": false, "message": "An unexpected error occurred." }` |

---

### 6.8 CORS Configuration

**File:** `CorsConfig.java`

```java
Allowed Origins:  http://localhost:5173, http://localhost:3000
Allowed Methods:  GET, POST, PUT, DELETE, OPTIONS
Allowed Headers:  *
Max Age:          3600 seconds
Credentials:      true
```

For production, replace `localhost:5173` with your deployed frontend domain.

---

## 7. Frontend — React

### 7.1 Configuration Files

#### `vite.config.ts`

```typescript
export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
    proxy: {
      '/api': {
        target: 'http://localhost:8080',
        changeOrigin: true,
      },
    },
  },
})
```

The proxy means all `axios.get('/api/services')` calls in React go to `http://localhost:8080/api/services` during development. No CORS issues.

#### `tailwind.config.js`

Custom design tokens registered:

```javascript
colors: {
  navy:    { 900: '#0d1b3e', 950: '#060d1f', ... }
  crimson: { 600: '#c41e3a', 700: '#9b1b30', ... }
  gold:    { 500: '#f59e0b', 600: '#d4a017', ... }
}
fontFamily: {
  serif: ['Playfair Display', 'Georgia', 'serif']
  sans:  ['Inter', 'system-ui', 'sans-serif']
}
animation: {
  'float':      'float 6s ease-in-out infinite'
  'pulse-gold': 'pulseGold 2s ease-in-out infinite'
}
boxShadow: {
  'gold':       '0 4px 20px rgba(212,160,23,0.4)'
  'card':       '0 10px 40px rgba(0,0,0,0.12)'
  'card-hover': '0 20px 60px rgba(0,0,0,0.2)'
}
```

---

### 7.2 Routing

Defined in `App.tsx` using React Router v6:

| Path | Component | Description |
|------|-----------|-------------|
| `/` | `Home` | Homepage with hero, service cards, stats, testimonials |
| `/test-prep` | `TestPrep` | All courses with category filter |
| `/test-prep/:slug` | `ServiceDetail` | Individual course detail + pricing |
| `/resources` | `Resources` | Study materials with category filter |
| `/contact` | `Contact` | Contact form + trainer info |
| `/about` | `About` | Trainer bio, timeline, philosophy |

Page transitions use `AnimatePresence` from Framer Motion (`mode="wait"`).

---

### 7.3 Pages

#### `Home.tsx`

Sections rendered in order:
1. `HeroSection` — Full-viewport hero
2. Services grid — 3-column grid of `ServiceCard` (fetched from API)
3. `StatsSection` — Dashboard with charts
4. "Why Choose Us" — 4 feature blocks
5. Testimonials — 3 cards
6. CTA Banner — Book Free Demo

**Data:** Calls `fetchServices()` on mount.

#### `TestPrep.tsx`

- Page hero (navy gradient)
- Sticky category filter tabs: All | English Proficiency | NAATI CCL | Language Learning
- Grid of `ServiceCard` filtered by active category
- **Data:** Calls `fetchServices()` on mount, filters client-side

#### `ServiceDetail.tsx`

- Reads `:slug` from URL params
- Fetches single service via `fetchServiceBySlug(slug)`
- **Mode of Teaching toggle** — switches between 1-on-1 and Group, updates price display live
- Features list with checkmarks
- Highlights grid
- Two CTA sections

**Mode of Teaching:**
```typescript
const [mode, setMode] = useState<TeachingMode>('1-on-1')
const price = mode === '1-on-1' ? service.pricing.oneOnOne : service.pricing.group
```

#### `Resources.tsx`

- Sticky category filter: All | IELTS | PTE | CELPIP | NAATI | Spoken Hindi
- Resource cards showing: icon, category tag, type, title, description, free/premium badge
- Calls `fetchResources()` on mount

#### `Contact.tsx`

- Left column: contact info (phone, email, Google Meet, response time, timezone)
- Right column: full enquiry form identical to modal
- WhatsApp quick-link button
- On submit: calls `submitEnquiry()`, shows inline success state

#### `About.tsx`

- Hero with trainer name, qualifications as badges
- Trainer portrait frame with stats overlay
- Full bio (4 paragraphs)
- Experience timeline: 23+ Yrs Hindi, 11.5 Yrs NAATI Hindi, 6 Yrs NAATI Telugu
- Teaching philosophy: 4 value cards
- CTA to book demo

---

### 7.4 Components

#### `Navbar.tsx`

- **Sticky** — fixed to top, `z-50`
- **Scroll effect** — after 20px scroll: adds `bg-navy-900/95 shadow-lg`, otherwise transparent
- **Backdrop blur** — `.nav-blur` class applies `backdrop-filter: blur(16px)`
- **Dropdown** — "Test Prep" shows child links on hover (desktop), expands on mobile
- **Mobile menu** — hamburger toggles `AnimatePresence` animated panel
- **"Book Free Demo" CTA** — opens `EnquiryModal`
- Closes mobile menu and dropdown on route change via `useEffect([location.pathname])`

#### `EnquiryModal.tsx`

Lead capture form. Opens from any "Book Free Demo" or "Enquire" button site-wide.

**Fields:**
| Field | Type | Validation |
|-------|------|-----------|
| Name | text | Required, min 2 chars |
| Email | email | Required, valid format |
| Phone / WhatsApp | tel | Required, 7-15 digits/+/- |
| Course | select | Required (6 options) |
| Mode of Teaching | select | Required: 1-on-1 or Group |
| Message | textarea | Optional |

**Behaviour:**
- Opens/closes with Framer Motion scale + fade animation
- Body scroll locked while open (`document.body.style.overflow = 'hidden'`)
- Inline field-level error messages
- On success: shows thank-you state with WhatsApp number
- Accepts `defaultService` prop — pre-selects course when opened from a ServiceCard

#### `ServiceCard.tsx`

Implements the Core Interventions card style from the reference.

**Structure:**
- Gradient header (uses `service.colorFrom` → `service.colorTo`)
- Category badge (top-left)
- Icon + Title + Duration
- Short description
- Features list (first 4)
- Pricing row (1-on-1 / Group side by side)
- Two action buttons: "Learn More" → navigates to detail | "Enquire" → opens modal

**Hover effect:** `translateY(-8px)` + elevated shadow via `.service-card` CSS class.

#### `StatsSection.tsx`

Dashboard section on the homepage.

**Metrics displayed:**
| Key | Label | Suffix | Icon |
|-----|-------|--------|------|
| `totalStudents` | Students Trained | + | Users |
| `totalCourses` | Expert Courses | | BookOpen |
| `yearsOfExpertise` | Years of Expertise | + | Award |
| `successRate` | Success Rate | % | TrendingUp |

**Charts:**
- **Bar Chart** (Recharts `BarChart`) — yearly student count 2019–2024, gold bars
- **Pie Chart** (Recharts `PieChart` with `innerRadius` donut style) — enrolments by course, each course uses its assigned hex color

**Animation:** `useInView` hook triggers `CountUp` animation when section enters viewport. `triggerOnce: true` prevents repeat.

#### `HeroSection.tsx`

Full-viewport (`min-h-screen`) section with:
- Left: pre-heading badge, H1 heading, trainer description, 4 trust badges, 2 CTA buttons
- Right: decorative trainer portrait frame with floating animated course badges
- Bottom: SVG wave shape transitions to white background
- Buttons: "Book Free Demo" (gold, pulsing) | "Explore Courses" (outline)

#### `WhatsAppButton.tsx`

Fixed floating button at `bottom-6 right-6`, `z-50`. Links to `https://wa.me/917989485645`. Animates in with spring physics after 1.5s delay, scales on hover.

#### `Footer.tsx`

4-column layout:
1. Brand (logo + tagline + city)
2. Quick Links (5 nav links)
3. Our Courses (6 course links)
4. Contact (phone, email, Google Meet, website, WhatsApp button)

---

### 7.5 Utilities

#### `src/utils/api.ts`

Axios instance pre-configured with:
- `baseURL: '/api'`
- `timeout: 10000` (10 seconds)
- `Content-Type: application/json`

Exported functions:

```typescript
fetchServices()                    → Promise<CourseService[]>
fetchServiceBySlug(slug: string)   → Promise<CourseService>
fetchResources(category?: string)  → Promise<Resource[]>
fetchStats()                       → Promise<SiteStats>
submitEnquiry(data: EnquiryRequest)→ Promise<{ success, message }>
```

#### `src/utils/icons.ts`

Maps icon name strings (stored in MongoDB) to Lucide React components:

```typescript
const ICON_MAP: Record<string, LucideIcon> = {
  BookOpen, Target, Award, Languages, Star, MessageCircle,
  FileText, Mic, MapPin, Users, Search, Calculator,
}
export function getIcon(name: string): LucideIcon
```

Falls back to `HelpCircle` if icon name is not registered. This decouples icon names from specific imports across components.

---

### 7.6 TypeScript Types

All shared types defined in `src/types/index.ts`:

```typescript
interface Pricing        { oneOnOne: number; group: number }
interface CourseService  { id, name, slug, category, description, shortDescription,
                           icon, colorFrom, colorTo, features, highlights,
                           pricing, duration, sortOrder }
interface EnquiryRequest { name, email, phone, service, mode, message }
interface Resource       { id, title, description, type, category, icon, url, free, createdAt }
interface YearlyData     { year: number; students: number }
interface CourseEnrollment { course: string; count: number; color: string }
interface SiteStats      { totalStudents, totalCourses, yearsOfExpertise, successRate,
                           yearlyData, courseEnrollments }
type TeachingMode        = '1-on-1' | 'group'
```

---

### 7.7 Styling System

**Global CSS** (`src/index.css`) defines CSS custom properties and utility classes:

| Class | Purpose |
|-------|---------|
| `.hero-bg` | Navy→crimson gradient + radial overlays for depth |
| `.stats-bg` | Deep navy gradient for the dashboard section |
| `.service-card` | Transition: `translateY(-8px)` + shadow on hover |
| `.gold-border` | Gold border with glow on hover |
| `.section-heading::after` | Gold underline bar under section titles |
| `.btn-primary` | Gold gradient button with shadow |
| `.btn-outline` | White border button, gold on hover |
| `.testimonial-card` | White card with 4px gold left border |
| `.nav-blur` | Backdrop blur for the sticky navbar |
| `.highlight-badge` | Gold-tinted tag for course highlights |
| `.spinner` | CSS loading spinner (gold border-top) |
| `.dots-pattern` | Radial dot pattern background |
| `.text-gold-shimmer` | Solid gold `#d4a017` text color |
| `.animate-float` | 5s float keyframe animation |

**Typography:**
- Headings: `font-serif` → Playfair Display (loaded from Google Fonts)
- Body: `font-sans` → Inter (loaded from Google Fonts)

---

## 8. MongoDB Database

**Database name:** `vaishnavi_academy`
**Connection:** `mongodb://localhost:27017/vaishnavi_academy`

### Collections

#### `services`

```json
{
  "_id": "ObjectId",
  "name": "IELTS Training",
  "slug": "ielts-training",
  "category": "English Proficiency",
  "description": "...",
  "shortDescription": "...",
  "icon": "BookOpen",
  "colorFrom": "#1e3a8a",
  "colorTo": "#3b82f6",
  "features": ["Listening Techniques", "Reading Strategies", ...],
  "highlights": ["Target Band 7+", "8-Week Program", ...],
  "pricing": { "oneOnOne": 15000.0, "group": 8000.0 },
  "duration": "8 Weeks",
  "sortOrder": 1
}
```

Index: unique index on `slug`.

#### `enquiries`

```json
{
  "_id": "ObjectId",
  "name": "Priya Sharma",
  "email": "priya@email.com",
  "phone": "+91 98765 43210",
  "service": "NAATI CCL Hindi",
  "mode": "1-on-1",
  "message": "...",
  "status": "pending",
  "createdAt": "2026-12-22T10:30:00"
}
```

No indexes beyond `_id`. Sorted by `createdAt` DESC in queries.

#### `resources`

```json
{
  "_id": "ObjectId",
  "title": "IELTS Writing Band 7+ Guide",
  "description": "...",
  "type": "Guide",
  "category": "IELTS",
  "icon": "FileText",
  "url": "#",
  "free": true,
  "createdAt": "2026-12-21T10:00:00"
}
```

#### `stats`

```json
{
  "_id": "main",
  "totalStudents": 500,
  "totalCourses": 6,
  "yearsOfExpertise": 23,
  "successRate": 95,
  "yearlyData": [
    { "year": 2019, "students": 42 },
    { "year": 2020, "students": 61 },
    ...
  ],
  "courseEnrollments": [
    { "course": "IELTS", "count": 185, "color": "#3b82f6" },
    ...
  ]
}
```

Singleton document — always queried by `_id = "main"`.

---

## 9. REST API Reference

### Base URL

```
Development:  http://localhost:8080/api
```

### Endpoints

#### GET `/api/services`

Returns all courses ordered by `sortOrder`.

**Query params:**
- `category` (optional): Filter by category name

**Response 200:**
```json
[
  {
    "id": "...",
    "name": "IELTS Training",
    "slug": "ielts-training",
    "category": "English Proficiency",
    "shortDescription": "...",
    "description": "...",
    "icon": "BookOpen",
    "colorFrom": "#1e3a8a",
    "colorTo": "#3b82f6",
    "features": [...],
    "highlights": [...],
    "pricing": { "oneOnOne": 15000.0, "group": 8000.0 },
    "duration": "8 Weeks",
    "sortOrder": 1
  }
]
```

---

#### GET `/api/services/{slug}`

Returns a single service.

**Response 200:** Single `CourseService` object
**Response 404:** When slug not found

---

#### POST `/api/enquiries`

Submits a new lead enquiry.

**Request body:**
```json
{
  "name":    "Required — min 2 chars",
  "email":   "Required — valid email",
  "phone":   "Required — 7-15 digit phone",
  "service": "Required — course name",
  "mode":    "Required — '1-on-1' or 'group'",
  "message": "Optional"
}
```

**Response 201:**
```json
{ "success": true, "message": "Thank you! We will contact you within 24 hours.", "id": "..." }
```

**Response 400 (validation error):**
```json
{ "success": false, "errors": { "email": "Invalid email format", "name": "Please enter..." } }
```

---

#### GET `/api/resources`

Returns all study resources ordered by `createdAt` DESC.

**Query params:**
- `category` (optional): `IELTS` | `PTE` | `CELPIP` | `NAATI` | `Spoken Hindi`

**Response 200:** Array of `Resource` objects

---

#### GET `/api/stats`

Returns the singleton stats document.

**Response 200:** `SiteStats` object with all metrics and chart data
**Response 404:** If stats not yet seeded

---

## 10. Running the Application

### Start MongoDB

```bash
# Windows (if not running as service)
"C:\Program Files\MongoDB\Server\6.0\bin\mongod.exe" --dbpath "C:\data\db"
```

### Start Backend

```bash
cd C:/Users/Chait/IdeaProjects/vaishnavi-academy/backend
mvn spring-boot:run
```

**Expected output:**
```
Started VaishnaviAcademyApplication in X.XXX seconds
Seeding course services...
Seeded 6 services
Seeding resources...
Seeded 8 resources
Seeding site stats...
Seeded site stats
```

### Start Frontend

```bash
cd C:/Users/Chait/IdeaProjects/vaishnavi-academy/frontend
npm run dev
```

**Expected output:**
```
  VITE v5.2.8  ready in 400 ms
  ➜  Local:   http://localhost:5173/
```

### Open in Browser

Navigate to: `http://localhost:5173`

---

## 11. Build for Production

### Frontend

```bash
cd frontend
npm run build
```

Output: `frontend/dist/` — static files ready to serve via Nginx, Apache, or a CDN.

### Backend

```bash
cd backend
mvn clean package -DskipTests
```

Output: `backend/target/academy-1.0.0.jar`

**Run the JAR:**
```bash
java -jar backend/target/academy-1.0.0.jar
```

### Production CORS Update

In `CorsConfig.java`, update allowed origins before deploying:

```java
config.setAllowedOrigins(List.of("https://yourdomain.com"));
```

---

## 12. Environment Variables

Currently all config is in `application.properties`. For production, override with environment variables:

| Property | Environment Variable | Default |
|---------|---------------------|---------|
| `server.port` | `SERVER_PORT` | 8080 |
| `spring.data.mongodb.host` | `SPRING_DATA_MONGODB_HOST` | localhost |
| `spring.data.mongodb.port` | `SPRING_DATA_MONGODB_PORT` | 27017 |
| `spring.data.mongodb.database` | `SPRING_DATA_MONGODB_DATABASE` | vaishnavi_academy |

**Running with environment overrides:**
```bash
java -jar academy-1.0.0.jar \
  --spring.data.mongodb.host=your-mongo-host \
  --spring.data.mongodb.database=prod_vaishnavi
```

---

## 13. Data Seeding

The `DataInitializer` runs on every startup but is **idempotent** — data is only inserted if the collection is empty.

**To re-seed (force fresh data):**
```bash
# Connect to MongoDB
mongosh

# Drop collections
use vaishnavi_academy
db.services.drop()
db.resources.drop()
db.stats.drop()
exit

# Restart the backend — it will re-seed automatically
```

**To update stats (e.g., change total students from 500 to 600):**
```bash
mongosh
use vaishnavi_academy
db.stats.updateOne({ _id: "main" }, { $set: { totalStudents: 600 } })
```

**To add a new enquiry status (e.g., mark as contacted):**
```bash
db.enquiries.updateOne(
  { _id: ObjectId("...") },
  { $set: { status: "contacted" } }
)
```

---

## 14. Design System

### Color Palette

| Token | Hex | Usage |
|-------|-----|-------|
| Navy 900 | `#0d1b3e` | Primary dark background, navbar, buttons |
| Navy 950 | `#060d1f` | Deepest backgrounds |
| Crimson 700 | `#9b1b30` | Hero gradient end, NAATI cards |
| Gold 600 | `#d4a017` | Primary accent, borders, icons |
| Gold 400 | `#fbbf24` | Hover states, shimmer |
| White | `#ffffff` | Card backgrounds, text on dark |
| Gray 50 | `#f9fafb` | Page backgrounds |
| Light Bg | `#f8f4ef` | Warm cream for testimonial section |

### Typography

| Element | Font | Weight | Size |
|---------|------|--------|------|
| H1 (hero) | Playfair Display | 800 | 4xl–6xl |
| H2 (sections) | Playfair Display | 700 | 3xl–4xl |
| H3 (cards) | Playfair Display | 700 | xl |
| Body | Inter | 400 | base (16px) |
| Labels | Inter | 500–600 | sm (14px) |
| Badges/captions | Inter | 600 | xs (12px) |

### Component States

| State | Effect |
|-------|--------|
| Button hover | `translateY(-2px)` + increased shadow |
| Card hover | `translateY(-8px)` + gold border glow |
| Nav link active | `text-gold-400 bg-white/10` |
| Input focus | `border-gold-500 ring-gold-100` |
| Input error | `border-red-400 ring-red-200` |

---

## 15. Feature Reference

### Book Free Demo / Enquiry Modal

**Trigger points across the site:**
- Navbar "Book Free Demo" button (all pages)
- Hero Section "Book Free Demo" CTA
- Each `ServiceCard` "Enquire" button (pre-fills course)
- `ServiceDetail` page "Enquire Now" button (pre-fills course)
- Contact page CTA banner
- About page CTA section

All funnel into `POST /api/enquiries` with form data stored in MongoDB.

### Mode of Teaching Dropdown

Appears in:
1. **EnquiryModal** — select field for submission preference
2. **ServiceDetail** — toggle buttons that dynamically update the displayed price
3. **Contact form** — select field

Values: `"1-on-1"` (1-on-1 Sessions) | `"group"` (Group Sessions)

### Dashboard / Stats Section

Located on the Home page. Lazy-loaded data from `GET /api/stats`.

Animated counters only trigger when the section enters the viewport (`useInView` with `triggerOnce: true`).

Charts:
- **Bar Chart:** `yearlyData` array → students per year 2019–2024
- **Pie/Donut Chart:** `courseEnrollments` array → enrolment count per course

### Service Cards (Core Interventions Style)

Each card includes:
- Gradient header matching the course's colour scheme
- Category badge in the header
- Lucide icon (mapped from string stored in MongoDB)
- Course name + duration
- Short description
- 4 features with coloured dot bullets
- Side-by-side 1-on-1 vs Group pricing
- "Learn More" (navigate) + "Enquire" (modal) buttons

### Floating WhatsApp Button

Always visible in bottom-right corner. Links directly to `https://wa.me/917989485645` (WhatsApp Web). Spring-physics entrance animation after 1.5s.

---

## 16. Troubleshooting

### Backend won't start — MongoDB connection refused

```
Error: Connection refused (localhost:27017)
```

**Fix:** Start MongoDB service.
```bash
# Windows
net start MongoDB

# Or manually
mongod --dbpath C:\data\db
```

---

### Backend won't start — Lombok not generating code

```
Error: cannot find symbol — getSlug(), setName(), etc.
```

**Fix:** Enable annotation processing in your IDE.
- **IntelliJ:** Settings → Build → Compiler → Annotation Processors → Enable

---

### Frontend won't start — port already in use

```
Error: Port 5173 is in use
```

**Fix:** Kill the existing process or change port in `vite.config.ts`:
```typescript
server: { port: 3000 }
```

---

### API calls return CORS errors in browser

Ensure the Vite proxy is configured and you are accessing the app via `http://localhost:5173`, not by opening the HTML file directly. The proxy only works through the Vite dev server.

---

### Data not appearing on the frontend

1. Check backend is running: `curl http://localhost:8080/api/services`
2. Check MongoDB has data: `mongosh → use vaishnavi_academy → db.services.countDocuments()`
3. If collections are empty, restart the backend — `DataInitializer` will seed on startup

---

### Charts not rendering

Recharts requires a container with explicit width. If the stats section appears but charts are blank, check that the parent container has a defined width (`w-full` / `max-w-*`). The `ResponsiveContainer` reads parent dimensions.

---

### TypeScript compilation errors after editing

```bash
cd frontend
npx tsc --noEmit
```

This runs type-checking without producing output files. Resolve any errors reported before running the dev server.

---

*End of Technical Documentation*
