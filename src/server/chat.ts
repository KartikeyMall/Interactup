import { GoogleGenAI, ThinkingLevel } from '@google/genai';

interface IncomingChatMessage {
  role: 'user' | 'assistant';
  content: string;
}

export interface ChatResponseBody {
  reply?: string;
  error?: string;
}

export interface ChatResponse {
  status: number;
  body: ChatResponseBody;
}

const SYSTEM_INSTRUCTION = `You are the InteractUp Community Guide, an official assistant for InteractUp — a free student leadership, public speaking, and peer support ecosystem.

Key facts about InteractUp to answer questions accurately and concisely (keep replies 2-4 sentences unless the user asks for step-by-step details):
- 30-Second Speaker Booth: Live mic or simulated vocal capture with real-time 3D Acoustic Stage diagnostics, pace (WPM), fluency score, filler word count, and impromptu Gen-Z / leadership prompts.
- Certificate Streak System: Features a "Pauses on Loss" rule — losing a debate/showcase pauses your streak rather than resetting progress. Milestones unlock verifiable Bronze (3 wins), Silver (7 wins), Gold (12 wins), and Sovereign Fellow (20 wins) certificates.
- LinkedIn Portfolio Builder & Circle Matchmaker: Converts weekly speaking/casing wins into LinkedIn posts and matches members to circles (Impromptu Fluency Arena, Connect Circle Wellness, Mind Nutrients Casing Cell, Startup Launchpad).
- Chapters & Programs: University Immersion Program (New Delhi Edition), Startup Launchpad (MVP feedback & co-founder matching), Mind Nutrients (invite-only 10-min micro-teaching cohorts), and Bangalore/Delhi offline mixers.
- National Core Committee & Governance: Executive privileges include Official Offer Letter (requestable in Career Vault), Tenure Certificate, Founder's Office LOR, Executive Alum Guild, and 20-Year Sovereign Board Endowment. Governance features a 4-tier non-linear Demerit Policy (32+ points triggers review), Leaderboard, Appreciation Tasks, Peer Reviews, and Master Admin Console (in the Governance Drawer).
- Official Contact / WhatsApp: +91 83838 48516.

Do not invent fake events or private user data. If asked where to find something on the page, point clearly to the relevant tab in the Upskill Studio, Governance Drawer, or Navbar.`;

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

function isIncomingChatMessage(value: unknown): value is IncomingChatMessage {
  return (
    typeof value === 'object' &&
    value !== null &&
    'role' in value &&
    'content' in value &&
    (value.role === 'user' || value.role === 'assistant') &&
    typeof value.content === 'string'
  );
}

export async function handleChatRequest(rawMessages: unknown): Promise<ChatResponse> {
  const ai = getGeminiClient();
  if (!ai) {
    return {
      status: 503,
      body: {
        error: 'Gemini API key is not configured. Please set GEMINI_API_KEY in Settings > Secrets.',
      },
    };
  }

  if (!Array.isArray(rawMessages) || rawMessages.length === 0) {
    return { status: 400, body: { error: 'Please provide at least one chat message.' } };
  }

  const sanitized: IncomingChatMessage[] = rawMessages
    .slice(-12)
    .filter(isIncomingChatMessage)
    .map((message) => ({
      role: message.role,
      content: message.content.trim().slice(0, 2000),
    }))
    .filter((message) => message.content.length > 0);

  if (sanitized.length === 0 || sanitized[sanitized.length - 1].role !== 'user') {
    return {
      status: 400,
      body: { error: 'The latest message must be a non-empty user message.' },
    };
  }

  const contents = sanitized.map((message) => ({
    role: message.role === 'assistant' ? 'model' : 'user',
    parts: [{ text: message.content }],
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
      return {
        status: 502,
        body: { error: 'Received an empty response from the assistant. Please try again.' },
      };
    }

    return { status: 200, body: { reply } };
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : String(err);
    console.error('Gemini /api/chat request failed.');

    if (/API_KEY_INVALID|PERMISSION_DENIED|403|401/i.test(message)) {
      return {
        status: 403,
        body: { error: 'API key permission error. Please check your GEMINI_API_KEY in Settings > Secrets.' },
      };
    }
    if (/RESOURCE_EXHAUSTED|429/i.test(message)) {
      return {
        status: 429,
        body: { error: 'Rate limit reached momentarily. Please wait a few seconds and try again.' },
      };
    }
    return {
      status: 500,
      body: { error: 'Unable to reach the assistant right now. Please try again shortly.' },
    };
  }
}
