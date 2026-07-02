# AI Project Builder Starter Repo

Starter repository for **From UX to Code Bootcamp** by **NumericSlick × MasarUX**.

This project is intentionally simple. It gives students a clean base for building the **AI Project Builder Web App** during the bootcamp.

## Project Idea

AI Project Builder helps users turn a raw idea into a structured project plan using AI.

The final app should generate:

- Project Brief
- Target Users
- Main Features
- User Flow
- Sitemap
- UI Pages
- Database Tables
- Development Tasks

## Tech Stack

- Next.js App Router
- React
- TypeScript
- Tailwind CSS

## Requirements

Install Node.js LTS before starting.

Recommended minimum: Node.js 20.9+

## Getting Started

Install dependencies:

```bash
npm install
```

Run the development server:

```bash
npm run dev
```

Open the app:

```text
http://localhost:3000
```

## Main Routes

```text
/                  Landing Page
/dashboard         Dashboard Page
/projects          Projects List Page
/projects/new      Create Project Page
/projects/result   AI Result Preview Page
```

## Folder Structure

```text
app/          Pages and routes
components/   Reusable UI components
data/         Temporary mock data
types/        TypeScript types
public/       Static assets
```

## Week 2 Student Tasks

### Day 1

- Run the project locally
- Understand `app/page.tsx`
- Understand reusable components
- Improve the Landing Page based on the Figma design

### Day 2

- Understand App Router routes
- Improve Dashboard page
- Reuse `PageHeader` and `StatCard`
- Check navigation between pages

### Day 3

- Understand mock data
- Improve `ProjectCard`
- Improve Projects List page
- Make the grid responsive

### Day 4

- Understand form state
- Improve Create Project form
- Improve AI Result page
- Prepare for Week 3 API integration

## Important Notes for Students

Do not add advanced features yet:

- No login
- No payment
- No database yet
- No real AI yet
- No dashboard analytics yet

Focus on:

- Clean UI
- Clean components
- Clear routing
- Working form
- Good spacing
- Matching the Figma design

## Week 3 Preview

In Week 3, this starter will be extended with:

- API routes
- Request/response handling
- Mock AI generation
- Real AI integration option
- Form-to-API connection

## Week 4 Preview

In Week 4, this starter will be extended with:

- Supabase PostgreSQL
- Prisma
- Save generated projects
- Fetch project list from database
- Deploy to Vercel
