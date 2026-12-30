# Evidentia

A web app that turns a set of research papers into a comparison table where every value links to a verified quote from its paper.

## Why

Students writing literature reviews search several platforms, read long papers and compare findings by hand. AI summaries save time but cannot easily be checked. Evidentia shows no extracted value unless its supporting quote is found in the paper's own text, and lets a supervisor review the result.

## Planned features

- **Paper discovery:** search open-access papers through the arXiv API, or upload a PDF.
- **Review workspace:** group papers into reviews with tags and notes.
- **Verified extraction:** pull each paper's problem, method, dataset, metric and result, each with a supporting quote checked against the paper text.
- **Comparison table:** view papers side by side, confirm or correct cells, and export to CSV.
- **Supervisor review:** supervisors comment on cells and flag doubtful ones.

## Tech stack

| Layer | Choice |
|---|---|
| Frontend | Next.js, Tailwind CSS |
| Backend | FastAPI (Python) |
| Database | PostgreSQL |
| AI | Gemini API |
| Auth | JWT, with student and supervisor roles |
| Deployment | Vercel (frontend), Render (backend) |

## Project structure

```
Evidentia/
├── frontend/   # Next.js app
└── backend/    # FastAPI service
```

## Setup

**Frontend** (requires Node.js 20 or later):

```bash
cd frontend
npm install
npm run dev
```

Then open http://localhost:3000.

**Backend:** coming soon.

## Status

Week 2 of 10: wireframes and frontend skeleton (Navbar, Hero, Card and Footer components, 4 page routes). Built during the TBI-GEU AI-Assisted Full Stack Web Development internship.
