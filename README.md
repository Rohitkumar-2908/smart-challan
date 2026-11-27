# Smart Challan Command Center

A premium Traffic Violation & Smart Challan Management System built with vanilla HTML, CSS, JavaScript, Node.js serverless endpoints, and MongoDB. This project intentionally contains no SQL, MySQL, relational schema files, or SQL dependency.

## Run locally

```bash
npm install
npm run dev
```

Open `http://localhost:3000`. Without a MongoDB connection string, the dashboard uses a realistic demo dataset so the interface and workflows remain available.

## Connect MongoDB

Create a MongoDB Atlas database, allow the deployment IPs, and set these environment variables in your local `.env` or Vercel project settings:

```env
MONGODB_URI=mongodb+srv://<user>:<password>@<cluster>/<database>
MONGODB_DB=smart_challan
```

The API uses these MongoDB collections: `owners`, `vehicles`, `drivers`, `licenses`, `violationTypes`, `violations`, `locations`, `evidence`, `challans`, `payments`, `appeals`, and `officers`. The dashboard endpoint reads live aggregate data when `MONGODB_URI` is configured; otherwise it safely returns demo mode.

## Deploy to Vercel

Import this repository into Vercel. The repository already includes `vercel.json`, `package.json`, a static `dist` build, and Node serverless functions under `api/`. Vercel will run `npm run build`, publish `dist`, and keep `/api/*` on the Node runtime. Add `MONGODB_URI` and `MONGODB_DB` in Vercel Project Settings → Environment Variables, then redeploy.

Useful checks after deployment:

- `/` — dashboard
- `/vehicles`, `/violations`, `/challans`, `/appeals`, `/officers`, `/analytics` — direct dashboard views
- `/api/health` — deployment health
- `/api/dashboard` — MongoDB-backed or demo dashboard payload

## Included workflows

The dashboard includes role switching for administrator, traffic officer, and vehicle owner views; vehicle registry; violation recording; challan and simulated payment management; appeals; officer directory; analytics; responsive navigation; search; filters; modal forms; toast notifications; and a live/demo sync indicator.
