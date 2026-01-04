# LEXIFY - Premium Legal Platform Frontend

A premium, glassmorphism-based frontend for LEXIFY - a lawyer-centric multi-role service booking platform.

## 🚀 Tech Stack

- **Next.js 14** (App Router)
- **TypeScript**
- **Tailwind CSS**
- **Framer Motion** (animations)
- **Recharts** (charts for admin dashboard)
- **Lucide React** (icons)
- **Zustand** (state management - ready for integration)

## 🎨 Design System

### Colors
- Primary: `#1E3A8A`
- Background: `#0D161E`
- Accent: `#3B82F6`
- Glass Background: `rgba(255,255,255,0.08)`

### Features
- Dark-first theme with glassmorphism effects
- Smooth animations and page transitions
- Responsive design
- Premium, professional UI/UX

## 📁 Project Structure

```
front/
├── app/                    # Next.js App Router pages
│   ├── page.tsx           # Landing page
│   ├── login/             # Authentication pages
│   ├── register/
│   ├── dashboard/         # User dashboard
│   ├── workers/           # Workers listing & profiles
│   ├── laws/              # Laws documentation
│   ├── ai-tutor/          # AI Legal Assistant
│   ├── profile/           # User profile
│   ├── worker/            # Worker pages
│   │   ├── dashboard/
│   │   ├── requests/
│   │   ├── videos/
│   │   └── profile/
│   └── admin/             # Admin pages
│       ├── dashboard/
│       ├── users/
│       ├── workers/
│       └── requests/
├── components/
│   ├── ui/                # Reusable UI components
│   │   ├── Button.tsx
│   │   ├── Card.tsx
│   │   ├── Input.tsx
│   │   ├── Modal.tsx
│   │   ├── Badge.tsx
│   │   ├── Select.tsx
│   │   └── Accordion.tsx
│   └── layout/            # Layout components
│       ├── Header.tsx
│       ├── Footer.tsx
│       ├── Sidebar.tsx
│       └── PageTransition.tsx
└── ...
```

## 🎯 Pages Overview

### Public Pages
- **Landing Page** (`/`) - Full marketing layout with hero, features, FAQ
- **Login** (`/login`) - User authentication
- **Register** (`/register`) - Multi-step registration (User/Worker)

### User Pages
- **Dashboard** (`/dashboard`) - User dashboard with stats and activity
- **Workers Listing** (`/workers`) - Browse and filter professionals
- **Worker Profile** (`/workers/[id]`) - Detailed worker profile with request form
- **Laws** (`/laws`) - Uzbekistan legal documentation browser
- **AI Tutor** (`/ai-tutor`) - Chat-based AI legal assistant
- **Profile** (`/profile`) - User profile settings

### Worker Pages
- **Dashboard** (`/worker/dashboard`) - Worker stats and recent requests
- **Requests** (`/worker/requests`) - Incoming request management
- **Videos** (`/worker/videos`) - Upload and manage solution videos
- **Profile** (`/worker/profile`) - Worker profile management

### Admin Pages
- **Dashboard** (`/admin/dashboard`) - Analytics and metrics
- **Users** (`/admin/users`) - User management
- **Workers** (`/admin/workers`) - Worker approval and management
- **Job Requests** (`/admin/requests`) - All job requests overview

## 🛠️ Getting Started

### Installation

```bash
cd front
npm install
```

### Development

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the application.

### Build

```bash
npm run build
npm start
```

## 🎨 Components

### UI Components

All reusable components are in `components/ui/`:

- **Button** - Multiple variants (primary, secondary, accent, outline, ghost)
- **Card** - Glassmorphism card with hover effects
- **Input** - Form input with label and error handling
- **Modal** - Animated modal dialog
- **Badge** - Status badges with variants
- **Select** - Dropdown select component
- **Accordion** - Collapsible FAQ sections

### Layout Components

- **Header** - Navigation header with mobile menu
- **Footer** - Site footer
- **Sidebar** - Role-based sidebar navigation
- **PageTransition** - Smooth page transitions

## 🎭 Design Features

### Glassmorphism
- Backdrop blur effects
- Transparent backgrounds with borders
- Smooth hover animations
- Professional premium look

### Animations
- Page transitions using Framer Motion
- Hover effects on interactive elements
- Smooth micro-interactions
- Loading states

### Responsive Design
- Mobile-first approach
- Breakpoints: sm, md, lg, xl
- Adaptive layouts for all screen sizes

## 📝 Notes

- All pages are client components (`'use client'`)
- State management ready for Zustand integration
- API endpoints need to be connected
- Authentication logic needs implementation
- Charts use Recharts library

## 🔗 Integration Points

The frontend is ready to connect to:
- REST API backend
- JWT authentication
- File upload for videos
- Real-time messaging (can be added)

## 📄 License

This project is part of the LEXIFY platform.

