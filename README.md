# Gram2City — Logistics & Parcel Delivery Frontend

Next.js 16 (App Router) + React 19 + TypeScript client application for the **Gram2City** parcel delivery platform, featuring public parcel tracking, role-based dashboards (Customer, Merchant, Rider, Admin), Leaflet maps, Stripe checkout, and Socket.IO real-time chat/tracking.

## Table of Contents

- [Key Features](#key-features)
- [Technology Stack](#technology-stack)
- [Application Routes](#application-routes)
- [Architecture](#architecture)
- [Prerequisites](#prerequisites)
- [Installation & Setup](#installation--setup)
- [Environment Variables](#environment-variables)
- [Available Scripts](#available-scripts)
- [Deployment](#deployment)

## Key Features

- **Public Portal & Live Tracking**: Landing page (`Banner`, `TrackerBar`, `CostCalculator`, `OurServices`, `HowItWorks`, `Testimonials`, `FAQ`), parcel booking (`addParcel`), rider onboarding (`beARider`), and Leaflet-powered tracking (`tracking/[id]`, `TrackingMap`).
- **Authentication**: Firebase Auth + custom JWT (`localStorage` token synced via `AuthInitializer` and `/auth/me` or `/users/sync`) with `login`, `register`, and `forgot-password` pages.
- **Role-Based Dashboards**:
  - **Admin (`/dashboard/*`)**: Parcel management, rider assignment (`assignRider`), rider/merchant approvals, user role management, financial settings, support messages, and full Landing Page CMS manager.
  - **Merchant**: Merchant parcel dashboard (`merchantParcels`, `MerchantDashboard`).
  - **Rider**: Pending/completed deliveries and earnings/idempotent payout requests (`myEarnings`).
  - **Customer**: Parcel list/details/editing, Stripe payment form (`PaymentForm.tsx`), payment history, address book, merchant application, and profile settings.
- **Real-Time Chat & Notifications**: Socket.IO client (`useSocketStore`, `useChatSocket`, `ChatWidget`, `NotificationBell`).

## Technology Stack

| Layer | Technology |
| --- | --- |
| **Framework** | Next.js 16 (`next@^16.2.7`, App Router), React 19, TypeScript 6 |
| **Styling & UI** | Tailwind CSS 4, Radix UI, Framer Motion, Lucide React, Recharts, Sonner |
| **State & Data** | Zustand 5 (`useAuthStore`, `useSocketStore`), TanStack React Query 5, Axios, React Hook Form + Zod 4 |
| **Maps & Real-Time** | Leaflet / `react-leaflet` + `react-leaflet-cluster`, Socket.IO Client 4 |
| **Auth & Payments** | Firebase Auth (`firebase`), Stripe Elements (`@stripe/react-stripe-js`) |
| **Code Quality** | ESLint, Prettier, Husky, `lint-staged` |

## Application Routes

- **Public (`src/app/(public)/`)**: `/`, `/about`, `/addParcel`, `/beARider`, `/contact`, `/faqs`, `/forbidden`, `/privacy`, `/terms`, `/tracking`, `/tracking/[id]`
- **Auth (`src/app/(auth)/`)**: `/login`, `/register`, `/forgot-password`
- **Dashboard (`src/app/dashboard/`)**:
  - Admin: `allParcels`, `assignRider`, `pendingRiders`, `approvedRiders`, `allCustomers`, `makeAdmins`, `manage-merchants`, `financialSettings`, `adminFeedback`, `messages`, `landingPageManager`
  - Merchant: `merchantParcels`
  - Rider: `pendingDeliveries`, `completedDeliveries`, `myEarnings`
  - User: `myParcels`, `parcels/[id]`, `editParcel/[id]`, `payment/[id]`, `paymentHistory`, `trackParcel`, `addresses`, `applyMerchant`, `feedback`, `updateProfile`

## Architecture

`src/app/layout.tsx` wraps the app in `Providers` (`ThemeProvider`, `QueryClientProvider`, `AuthInitializer`, `Toaster`). `src/api/axios.ts` provides `axiosPublic` and `axiosSecure` (which attaches JWT or Firebase ID tokens and handles `401`/`403` redirects).

## Prerequisites

- **Node.js** `20+`
- Running instance of [`gram2city-backend`](https://github.com/mrshanshuvo/gram2city-backend)

## Installation & Setup

```bash
git clone https://github.com/mrshanshuvo/gram2city-frontend.git
cd gram2city-frontend
cp .env.example .env.local
npm install
npm run dev
```

## Environment Variables

| Variable | Required | Description |
| --- | --- | --- |
| `NEXT_PUBLIC_API_URL` | Yes | Base URL of the Gram2City backend API |
| `NEXT_PUBLIC_FIREBASE_API_KEY` | Yes | Firebase Web API key |
| `NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN` | Yes | Firebase Auth domain |
| `NEXT_PUBLIC_FIREBASE_PROJECT_ID` | Yes | Firebase project ID |
| `NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET` | Yes | Firebase storage bucket |
| `NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID` | Yes | Firebase messaging sender ID |
| `NEXT_PUBLIC_FIREBASE_APP_ID` | Yes | Firebase app ID |
| `NEXT_PUBLIC_STRIPE_PK` | Yes | Stripe publishable key |
| `NEXT_PUBLIC_IMGBB_API_KEY` | No | Listed in `.env.example` (unused in `src/`) |

## Available Scripts

| Script | Command | Description |
| --- | --- | --- |
| `dev` | `next dev` | Start Next.js development server |
| `build` | `next build` | Build production bundle |
| `start` | `next start` | Start production server |
| `lint` / `lint:fix` | `eslint .` | Lint codebase |
| `format` / `format:check` | `prettier ...` | Format or check formatting |

## Deployment

Configured for Vercel (`vercel.json`, `framework: "nextjs"`) and Firebase Hosting (`firebase.json`), with GitHub Actions CI (`.github/workflows/ci.yml`).
