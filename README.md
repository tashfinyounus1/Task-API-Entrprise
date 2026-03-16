# Task API Enterprise

An enterprise-style backend for project and task management, designed to showcase production backend engineering for Master's applications and senior-level portfolio review.

## Stack
- Node.js + Express
- PostgreSQL + Prisma ORM
- Redis caching
- BullMQ background jobs
- JWT access + refresh tokens with rotation
- Role-based authorization
- OpenAPI / Swagger documentation
- Pino logging + Prometheus metrics
- Docker + Nginx + Docker Compose
- Zod validation
- Jest + Supertest
- GitHub Actions CI

## Key Enterprise Features
- API versioning: `/api/v1/*`
- Secure auth: login, refresh, logout, token rotation
- Project boards, members, tasks, comments, activity history
- Redis cache for high-read list endpoints
- Background job queue for email/event processing
- Event-driven domain hooks
- Request IDs and structured logging
- Metrics endpoint for Prometheus scraping
- Containerized deployment with reverse proxy

## Quick Start
1. Copy `.env.example` to `.env`
2. `npm install`
3. `npx prisma generate`
4. `npx prisma migrate dev --name init`
5. `npm run seed`
6. `npm run dev`
7. Optional: `npm run worker:email`

## Docker
`docker compose up --build`

## Docs
Swagger UI: `/api/docs`
Metrics: `/metrics`
Health: `/health`

## Important honesty note
This repository is an advanced, production-style scaffold. It includes the architecture and core features expected in a serious backend system, but you should still test, extend, and deploy it yourself before claiming it as a finished enterprise product in interviews.

## CV-ready description
**Task API Enterprise**  
*Node.js, Express, PostgreSQL, Prisma, Redis, BullMQ, JWT, Swagger, Docker, Nginx*  
Designed and implemented an enterprise-style RESTful backend for project and task management workflows. Developed secure JWT-based authentication with refresh-token rotation, role-based authorization, project boards, task assignment, comments, and activity history. Modeled relational data in PostgreSQL using Prisma ORM, added Redis caching for high-read endpoints, integrated BullMQ background jobs and event-driven workflows, exposed OpenAPI/Swagger documentation and Prometheus metrics, and containerized the system with Docker and Nginx for deployment readiness.
