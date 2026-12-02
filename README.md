# InteractUp

InteractUp is a responsive web app for exploring a student community focused on public-speaking practice, peer connection, wellness, and collaborative projects. The app combines interactive browser-side tools with an optional Gemini-powered community guide.

## What the app includes

- **Discovery page:** a “Find Your Circle” entry point, community pillars, navigation, and links to the main programs.
- **Upskill Studio:**
  - **30s Speaker Booth** for timed impromptu speaking practice and a diagnostic scorecard.
  - **Streak Ladder** for trying the win/loss streak flow and viewing milestone certificate previews.
  - **LinkedIn Builder** for generating and copying a post from a selected accomplishment.
  - **Circle Matchmaker** for answering a short quiz and receiving a program recommendation.
- **Community archive:** dated gallery entries are presented as past sessions. The page links to the community for current program dates and availability.
- **Co-creation hubs:** Startup Launchpad and Mind Nutrients information, with application links to external Google Forms.
- **Career Vault and committee area:** honor tiles, a letter-request form, and a volunteer inquiry that opens WhatsApp.
- **Governance portal:** community standards, leaderboard, appreciation tasks, peer reviews, and team/admin tools.
- **InteractUp Guide:** an optional chat assistant served through the app’s `/api/chat` endpoint.

Some sections are interactive demos rather than connected community services. See [Persistence and limitations](#persistence-and-limitations) before using the governance tools for real records.

## Technology

- React 19 and TypeScript
- Vite 8 with the React and Tailwind CSS Vite plugins
- Express 4 for the app server and chat API
- Three.js for the 3D speech diagnostic stage
- Google GenAI SDK for the optional Gemini chat assistant
- Motion and Lucide React for animation and icons

## Prerequisites

- Node.js 22.18 or newer
- npm (or Bun, using the checked-in `bun.lock`)

Node 22.18+ is recommended for both Vite 8 and the production `start` script, which runs `server.ts` directly with Node’s TypeScript support.

## Local setup

Install dependencies:

```sh
npm install

# Or, if you use Bun:
bun install
```

The server loads `.env` through `dotenv`. To create a local file, use the command for your shell:

```sh
# macOS / Linux
cp .env.example .env
```

```powershell
# Windows PowerShell
Copy-Item .env.example .env
```

Edit `.env` and replace the placeholder `GEMINI_API_KEY` with a Google Gemini API key if you want the chat assistant to respond. Keep real keys private; `.env` files are ignored by Git. The rest of the app can run without the key, but `/api/chat` returns an error until it is configured.

`.env.example` also lists `APP_URL` as a hosted app URL that Google AI Studio can inject. The current application source does not read `APP_URL` directly, so it is not needed for local development.

Start the development server:

```sh
npm run dev
```

The Express server runs Vite middleware in development and listens on port `3000` by default. Set `PORT` to use a different port.

## Available commands

| Command | Description |
| --- | --- |
| `npm run dev` | Start the Express/Vite development server. |
| `npm run lint` | Run TypeScript checking with `tsc --noEmit`. |
| `npm run build` | Create the production client build in `dist/`. |
| `npm run preview` | Preview the built client with Vite’s static preview server. |
| `npm start` | Start `server.ts` with Node. Set `NODE_ENV=production` to serve `dist/` instead of Vite development middleware. |

There is currently no dedicated test script in `package.json`.

## Production and deployment notes

**Live site:** [https://interactup-blush.vercel.app](https://interactup-blush.vercel.app)

Build the client first, then run the Express server with `NODE_ENV=production` and the required environment variables:

```sh
npm run build

# macOS / Linux
NODE_ENV=production npm start
```

```powershell
# Windows PowerShell
npm run build
$env:NODE_ENV = "production"
npm start
```

In local Express production mode, the server serves the files in `dist/` and handles `/api/chat`. On Vercel, `vercel.json` configures the Vite build and `api/chat.ts` serves the chat endpoint. The Express server binds to `0.0.0.0` and uses port `3000` unless `PORT` is set. `npm run preview` serves only the built client through Vite; it does not start the Express API, so the chat endpoint is unavailable in that preview.

The Vercel project is deployed through the CLI and is not connected to a Git-based deployment workflow. Configure `GEMINI_API_KEY` as a Production secret in Vercel; do not commit secrets. The comments in `.env.example` describe Google AI Studio’s runtime injection of `GEMINI_API_KEY` and `APP_URL`; the current application source does not read `APP_URL` directly.

## Project structure

```text
.
├── server.ts                     # Express server, Gemini chat endpoint, Vite middleware
├── package.json                  # Dependencies and npm scripts
├── .env.example                  # Local/runtime environment variable template
├── bun.lock                      # Bun dependency lockfile
├── index.html                    # HTML shell and page metadata
├── vite.config.ts                # Vite, React, Tailwind, and asset-copy configuration
├── metadata.json                 # App metadata and requested browser permissions
└── src/
    ├── main.tsx                  # React entry point
    ├── App.tsx                   # Page composition, shared state, and interactions
    ├── index.css                 # Global styles
    ├── components/               # Page sections, tools, modals, and chat UI
    ├── data/initialData.ts       # Initial content and external links
    ├── types/interactup.ts       # Shared TypeScript types
    ├── utils/soundEffects.ts     # UI sound effects
    └── assets/images/            # Gallery images
```

## Persistence and limitations

- Governance data is held in the browser and saved to `localStorage` only when the Governance Admin Console’s **Save & Update Live Site** control is used. It is not written to a server database or synchronized between browsers. The **Copy Backup Export Code** control copies a JSON backup to the clipboard.
- The team/admin passcode flow is implemented client-side. It is not secure authentication or authorization; do not use it to protect sensitive information or as a production access-control system.
- The Speaker Booth requests microphone permission when available. Speech recognition depends on browser support; when microphone capture is unavailable or denied, the booth uses a simulated capture. Its displayed diagnostic values are client-side heuristics/demo output, not a certified assessment.
- The Streak Ladder, Circle Matchmaker, and several governance interactions are client-side experiences. External application and community actions link to Google Forms or WhatsApp.
- Chat requests are sent from the browser to this app’s `/api/chat` endpoint and then to Google Gemini. The API key remains on the server; chat history is held in the current page session and is not persisted by the app.
- The archive contains past sessions, not a live event calendar. Current dates and availability are directed to the community.
