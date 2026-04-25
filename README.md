# Antigravity Universal SaaS Starter 🚀

This repository contains an enterprise-grade, highly scalable "Universal SaaS Starter" template designed for building B2B multi-tenant applications. Built with the Antigravity philosophy: **Lightweight, Modular, and Blazing Fast.**

## 🌟 Core Features

### 🏢 1. True Multi-Tenant Architecture
- **Wildcard Subdomain Routing:** Next.js Middleware automatically identifies the tenant based on the `Host` header (e.g., `tenant1.yourdomain.com`).
- **Schema-per-Tenant Isolation:** Powered by PostgreSQL and Drizzle ORM. Every tenant gets a dedicated, physically isolated database schema (`tenant_X`), ensuring zero data leakage between customers.
- **Dynamic Connection Management:** NestJS backend automatically switches database contexts on the fly based on incoming requests.

### 🔐 2. Centralized Identity & Auth (SSO via Logto)
- **Single Auth Server:** All projects and tenants are authenticated through a central Logto OpenID Connect provider (`auth.baha.tr`).
- **Dynamic Redirects:** Login and callback flows dynamically adapt to the user's specific tenant subdomain.
- **M2M Automation:** Includes automated scripts to programmatically create API Resources, RBAC Roles, and New Tenant Applications on Logto via Machine-to-Machine tokens.

### ⚡ 3. Enterprise-Grade Backend (NestJS + Fastify)
- **High Performance:** Utilizing the Fastify adapter instead of Express for maximum throughput.
- **Security First:** Built-in protection with Helmet (HTTP headers), CORS configurations, and Throttler (Rate Limiting) to prevent DDoS and spam.
- **Type-Safe ORM:** Drizzle ORM combined with `pg` provides blazing-fast SQL execution with 100% TypeScript safety.

### 🎨 4. Modern & Responsive Frontend (Next.js 15+ App Router)
- **Shadcn UI & Tailwind CSS:** Clean, accessible, and customizable enterprise dashboard UI components.
- **App Shell Architecture:** Includes an out-of-the-box persistent Sidebar, Header, and mobile-friendly Sheet menus.
- **Real-Time Validation:** Type-safe forms built with Zod and React Hook Form ensure invalid data never reaches the backend.
- **Global State Management:** `Zustand` pre-configured with local storage persistence for UI states (like dark mode and sidebar toggles).

## 📂 Project Structure

- `/backend`: NestJS application, database schemas, M2M logic, and DDL automation scripts.
- `/frontend`: Next.js 15+ application, UI components, App Router pages, and Zod schemas.

---

# Installation & Setup Guide 🛠️

This guide outlines the steps to initialize the Antigravity Universal SaaS Starter from scratch.

## 📋 Prerequisites
- Node.js (v18+)
- pnpm (v10+)
- PostgreSQL Server
- Logto Identity Provider Server (e.g., `auth.baha.tr`)

## 🚀 1. Database Setup (Backend)

1. Navigate to the backend directory:
   ```bash
   cd backend
   pnpm install
   ```

2. Configure your environment variables in `backend/.env`:
   ```env
   DATABASE_URL="postgres://user:pass@localhost:5432/antigravity"
   LOGTO_ENDPOINT="https://auth.baha.tr"
   LOGTO_M2M_APP_ID="your_m2m_app_id"
   LOGTO_M2M_APP_SECRET="your_m2m_app_secret"
   LOGTO_API_RESOURCE_INDICATOR="http://localhost:3001/api"
   ```

3. Push the global schema to your database:
   ```bash
   pnpm dlx drizzle-kit push
   ```

## 🔐 2. Logto Automation (M2M Setup)

The backend includes automated Machine-to-Machine (M2M) scripts to initialize Logto configurations without using the GUI.

1. **Bootstrap Logto:**
   Run the following script to automatically create your API resource, set up standard RBAC roles (SuperAdmin, TenantAdmin, User), and secure the backend.
   ```bash
   pnpm tsx scripts/setup-logto.ts
   ```

2. **Create Frontend Application:**
   Run the following script to create a "Traditional Web App" on Logto specifically for this SaaS project. This script will automatically create the application, fetch its ID and Secret, and update your `frontend/.env.local` file!
   ```bash
   pnpm tsx scripts/create-frontend.ts
   ```

## 🏗️ 3. Frontend Setup

1. Navigate to the frontend directory:
   ```bash
   cd ../frontend
   pnpm install
   ```

2. Your `frontend/.env.local` should have already been populated by the `create-frontend.ts` script. Verify it looks like this:
   ```env
   LOGTO_ENDPOINT="https://auth.baha.tr"
   LOGTO_APP_ID="auto_generated_app_id"
   LOGTO_APP_SECRET="auto_generated_secret"
   LOGTO_COOKIE_SECRET="generate_a_random_32_character_string_here"
   ```

## 🏃 4. Running the Project

Start the backend and frontend development servers concurrently.

**Terminal 1 (Backend):**
```bash
cd backend
pnpm start:dev
```

**Terminal 2 (Frontend):**
```bash
cd frontend
pnpm dev
```

Visit `http://localhost:3000` to access the global landing page, or navigate to a tenant subdomain (e.g., `http://tenant1.localhost:3000`) to access an isolated SaaS dashboard.

---
*Built with modern web standards and architectural best practices by the Antigravity Team.*
