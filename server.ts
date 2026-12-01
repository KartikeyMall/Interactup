import 'dotenv/config';
import express from 'express';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { createServer as createViteServer } from 'vite';
import { GoogleGenAI, ThinkingLevel } from '@google/genai';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const SYSTEM_INSTRUCTION = `You are the InteractUp Community Guide, an official assistant for InteractUp — a 100% free student leadership, public speaking, and peer support ecosystem (5,000+ active members).

Key facts about InteractUp to answer questions accurately and concisely (keep replies 2-4 sentences unless the user asks for step-by-step details):
- 30-Second Speaker Booth: Live mic or simulated vocal capture with real-time 3D Acoustic Stage diagnostics, pace (WPM), fluency score, filler word count, and impromptu Gen-Z / leadership prompts.
- Certificate Streak System: Features a "Pauses on Loss" rule — losing a debate/showcase pauses your streak rather than resetting progress. Milestones unlock verifiable Bronze (3 wins), Silver (7 wins), Gold (12 wins), and Sovereign Fellow (20 wins) certificates.
- LinkedIn Portfolio Builder & Circle Matchmaker: Converts weekly speaking/casing wins into LinkedIn posts and matches members to circles (Impromptu Fluency Arena, Connect Circle Wellness, Mind Nutrients Casing Cell, Startup Launchpad).
- Chapters & Programs: University Immersion Program (New Delhi Edition), Startup Launchpad (MVP feedback & co-founder matching), Mind Nutrients (invite-only 10-min micro-teaching cohorts), and Bangalore/Delhi offline mixers.
- National Core Committee & Governance: Executive privileges include Official Offer Letter (requestable in Career Vault), Tenure Certificate, Founder's Office LOR, Executive Alum Guild, and 20-Year Sovereign Board Endowment. Governance features a 4-tier non-linear Demerit Policy (32+ points triggers review), Leaderboard, Appreciation Tasks, Peer Reviews, and Master Admin Console (in the Governance Drawer).
- Official Contact / WhatsApp: +91 83838 48516.

Do not invent fake events or private user data. If asked where to find something on the page, point clearly to the relevant tab in the Upskill Studio, Governance Drawer, or Navbar.`;

interface IncomingChatMessage {
  role: 'user' | 'assistant';
  content: string;
}

function getGeminiClient(): GoogleGenAI | null {
  const apiKey = process.env.GEMINI_API_KEY?.trim();
  if (!apiKey || apiKey === 'MY_GEMINI_API_KEY') {
    return null;
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });
}

async function startServer() {
  const app = express();
  app.use(express.json({ limit: '1mb' }));

  app.post('/api/chat', async (req, res) => {
    const ai = getGeminiClient();
    if (!ai) {
      res.status(503).json({
        error: 'Gemini API key is not configured. Please set GEMINI_API_KEY in Settings > Secrets.',
      });
      return;
    }

    const rawMessages = req.body?.messages;
    if (!Array.isArray(rawMessages) || rawMessages.length === 0) {
      res.status(400).json({ error: 'Please provide at least one chat message.' });
      return;
    }

    const sanitized: IncomingChatMessage[] = rawMessages
      .slice(-12)
      .filter(
        (m): m is IncomingChatMessage =>
          Boolean(m) &&
          (m.role === 'user' || m.role === 'assistant') &&
          typeof m.content === 'string' &&
          m.content.trim().length > 0
      )
      .map((m) => ({
        role: m.role,
        content: m.content.trim().slice(0, 2000),
      }));

    if (sanitized.length === 0 || sanitized[sanitized.length - 1].role !== 'user') {
      res.status(400).json({ error: 'The latest message must be a non-empty user message.' });
      return;
    }

    const contents = sanitized.map((m) => ({
      role: m.role === 'assistant' ? 'model' : 'user',
      parts: [{ text: m.content }],
    }));

    try {
      const response = await ai.models.generateContent({
        model: 'gemini-4-hydrogen',
        contents,
        config: {
          systemInstruction: SYSTEM_INSTRUCTION,
          thinkingConfig: { thinkingLevel: ThinkingLevel.LOW },
        },
      });

      const reply = (response.text ?? '').trim();
      if (!reply) {
        res.status(502).json({ error: 'Received an empty response from the assistant. Please try again.' });
        return;
      }

      res.json({ reply });
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : String(err);
      console.error('Gemini /api/chat error:', message);

      if (/API_KEY_INVALID|PERMISSION_DENIED|403|401/i.test(message)) {
        res.status(403).json({
          error: 'API key permission error. Please check your GEMINI_API_KEY in Settings > Secrets.',
        });
        return;
      }
      if (/RESOURCE_EXHAUSTED|429/i.test(message)) {
        res.status(429).json({
          error: 'Rate limit reached momentarily. Please wait a few seconds and try again.',
        });
        return;
      }
      res.status(500).json({
        error: 'Unable to reach the assistant right now. Please try again shortly.',
      });
    }
  });

  const isProduction = process.env.NODE_ENV === 'production';

  if (!isProduction) {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req, res) => {
      const indexFile = path.join(distDir, 'index.html');
      if (fs.existsSync(indexFile)) {
        res.sendFile(indexFile);
      } else {
        res.status(404).send('Build output not found.');
      }
    });
  }

  const port = Number(process.env.PORT) || 3000;
  app.listen(port, '0.0.0.0', () => {
    console.log(`InteractUp server running on http://0.0.0.0:${port}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
