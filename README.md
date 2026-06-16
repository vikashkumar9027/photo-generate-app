# AI Studio Pro

AI Studio Pro is a production-ready AI SaaS application for advanced image and video generation, enhancement, and management. It includes authentication, subscriptions, rich AI workflows, payment integrations, and an admin console.

## Tech Stack

- Next.js 15 (App Router)
- React 19
- TypeScript
- Tailwind CSS
- ShadCN UI
- Node.js + Express.js
- PostgreSQL
- Prisma ORM
- Redis
- AWS S3 / Cloudinary
- JWT Authentication
- Stripe + Razorpay Payments
- Docker

## Workspace Structure

- `frontend/`: Next.js web app and UI
- `backend/`: Express API, services, Prisma ORM, and business logic
- `deploy/`: Docker, Nginx, and CI/CD pipeline assets
- `docs/`: architecture, deployment, and API documentation

## Getting Started

1. Copy `.env.example` into `frontend/.env.local` and `backend/.env`
2. Set your database, Redis, S3/Cloudinary, Stripe, and Razorpay credentials
3. Run `docker compose up --build`

## Features

- Authentication, email verification, Google OAuth, JWT session management
- AI photo enhancement, text-to-image, image-to-image, motion video generation
- Subscription billing, credit tracking, transaction history, admin panel
- User gallery, notifications, settings, and analytics dashboards
