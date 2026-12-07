import { handleChatRequest, type ChatResponseBody } from '../src/server/chat.js';

interface ChatApiRequest {
  method?: string;
  body?: { messages?: unknown };
}

interface ChatApiResponse {
  setHeader(name: string, value: string): void;
  status(code: number): ChatApiResponse;
  json(body: ChatResponseBody): void;
}

export const config = {
  api: {
    bodyParser: { sizeLimit: '1mb' },
  },
};

export default async function handler(
  request: ChatApiRequest,
  response: ChatApiResponse
): Promise<void> {
  if (request.method !== 'POST') {
    response.setHeader('Allow', 'POST');
    response.status(405).json({ error: 'Method not allowed.' });
    return;
  }

  const result = await handleChatRequest(request.body?.messages);
  response.status(result.status).json(result.body);
}
