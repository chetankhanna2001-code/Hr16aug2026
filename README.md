# PeopleHub — HR Portal

Full-stack HR Portal with an embedded Azure OpenAI-powered chat agent.

Structure

- frontend/ — React 18 + Vite + TypeScript app
- backend/ — Node + Express API (local dev)
- netlify/functions/chat.ts — Netlify Function for serverless deployment

Quick local run

1. Frontend

```bash
cd frontend
npm install
npm run dev
```

2. Backend (local)

```bash
cd backend
npm install
node index.js
```

The frontend dev server proxies `/api` to `http://localhost:4000` for local chat requests.

Netlify deploy

1. Create a GitHub repo and push the project.
2. In Netlify, connect the repo.
3. Set Environment Variables in Netlify (Project -> Settings -> Environment):
   - `AZURE_OPENAI_ENDPOINT`
   - `AZURE_OPENAI_API_KEY`
   - `AZURE_OPENAI_DEPLOYMENT`
4. Build settings in Netlify:
   - Base directory: `frontend`
   - Build command: `npm run build`
   - Publish directory: `frontend/dist`
   - Functions directory: `netlify/functions`

See `netlify.toml` for example configuration.

Files to verify first

- Ensure the brand colors in CSS use these exact hex values:
  - primary: `#1f3a5f`
  - accent: `#2e8b76`
  - background: `#f5f7fa`
  - text: `#1a1a1a`
- `header` title reads exactly: "PeopleHub — HR Portal"
- Chat launcher button label reads exactly: "Ask HR"
- Agent initial message reads exactly: "Hi, I'm your HR assistant. Ask me about leave, payroll, or policies."

License

This scaffold is provided as-is for demo and educational use.

Local verification checklist

- Ensure Node.js (>=18) and npm are installed.
- Copy `.env.example` to `.env` (root) and set values for local backend if you want Azure integration.

Detailed local run

1) Install frontend dependencies and run the dev server (Vite):

```bash
cd frontend
npm install
npm run dev
```

2) Install backend dependencies and start the Express server:

```bash
cd backend
npm install
node index.js
```

The frontend dev server runs on `http://localhost:3000` and proxies `/api` to the backend at `http://localhost:4000`.

Testing the chat locally

- Open the site at `http://localhost:3000` and click the `Ask HR` launcher to open the chat.
- If you have set `AZURE_OPENAI_*` variables in a `.env` file in the project root (or set them in your environment), the backend and Netlify function will call Azure OpenAI. If not present, a safe demo reply is returned.

GitHub + Netlify deploy (exact steps)

1. Create a new GitHub repository (private or public) and push this project root. Example commands:

```bash
git init
git add .
git commit -m "Initial PeopleHub scaffold"
git branch -M main
git remote add origin https://github.com/YOUR_ACCOUNT/YOUR_REPO.git
git push -u origin main
```

2. In Netlify: New Site → Import from Git → choose your GitHub repo.

3. Build & deploy settings (Netlify UI) or rely on `netlify.toml` in repo:

- Base directory: `frontend`
- Build command: `npm run build`
- Publish directory: `frontend/dist`
- Functions directory: `netlify/functions`

4. In Netlify Project → Site settings → Build & deploy → Environment, add the three variables exactly:

- `AZURE_OPENAI_ENDPOINT`
- `AZURE_OPENAI_API_KEY`
- `AZURE_OPENAI_DEPLOYMENT`

These variables keep your key server-side and are available to the Netlify Function during execution.

Netlify Functions note

- The function located at `netlify/functions/chat.ts` is deployed as a serverless endpoint. `netlify.toml` includes a redirect so `/api/chat` maps to the function.

What to verify immediately after deploy

- The site loads and the left sidebar shows the four links (Dashboard, Leave, Employees, Policies).
- Header title shows exactly: "PeopleHub — HR Portal".
- Chat launcher button shows exactly: "Ask HR" and opens the chat window.
- Agent initial message appears exactly as: "Hi, I'm your HR assistant. Ask me about leave, payroll, or policies.".
- Brand colors are correct (see `frontend/src/styles/global.css`).

If you want me to push to GitHub for you, provide a repo URL or grant access; otherwise follow the git commands above.