# JobTrackAI - Frontend (Day 1)
This is the Day-1 frontend for **JobTrackAI** (React). It contains pages for Login, Register, Dashboard and Add Job with routing and a simple fake-auth flow (no backend required to see UI).

## Run locally
1. Install dependencies:
   ```
   npm install
   ```
2. Start dev server:
   ```
   npm start
   ```
3. Open http://localhost:3000

## Notes
- This is a minimal UI scaffold for Day 1: Login/Register/Dashboard/Add Job.
- Authentication is simulated (a fake token is stored in localStorage on login).
- API calls are ready to be wired to the backend later (API base in `src/api/api.js`).

## How to use this project to apply to jobs (step-by-step)
1. Push to GitHub:
   - `git init`
   - `git add .`
   - `git commit -m "Day1 frontend: JobTrackAI UI scaffold"`
   - Create a repo on GitHub and push.
2. Deploy to Vercel / Netlify:
   - Connect your GitHub repo and deploy (default build command `npm run build`).
3. Add to resume:
   - Project: JobTrackAI — Frontend (React)
   - Bullet points: Implemented login/register UI, job dashboard, protected routes, ready for AI integration.
   - Add link to live demo and GitHub.
4. Prepare a short demo:
   - Record 2–3 minute screen recording showing Login -> Dashboard -> Add Job -> AI buttons.
5. Interview talking points:
   - Explain component structure, routing, token storage approach, and how you'll integrate backend AI endpoints.

