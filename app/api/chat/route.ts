// The app/api/chat route — the Connect ticket fills this in. It is a stub on purpose.
//
// Outline of what goes here (Vercel AI SDK + the free OpenRouter model):
//
//   import { convertToModelMessages, isStepCount, streamText, tool } from 'ai'
//   import { createOpenRouter } from '@openrouter/ai-sdk-provider'
//   import { z } from 'zod'
//
//   const openrouter = createOpenRouter({ apiKey: process.env.OPENROUTER_API_KEY })
//
//   const result = streamText({
//     model: openrouter('openrouter/free'),
//     instructions: '...your system prompt...',
//     messages: await convertToModelMessages(messages),
//     stopWhen: isStepCount(5), // without this it stops at the tool call and never writes a reply
//     tools: {
//       // TODO: the tools you wrote in the Define ticket (findDishes and dishDetails, from lib/menu.ts),
//       // each as tool({ description, inputSchema: z.object({ ... }), execute }), calling your code in lib/.
//     },
//   })
//   return result.toUIMessageStreamResponse() // the page shows the tool parts, never the text parts
//
// The key is read here, on the server, and never sent to the browser.

export async function POST() {
  if (!process.env.OPENROUTER_API_KEY) {
    return Response.json({ error: 'OPENROUTER_API_KEY is not set — see .env.example' }, { status: 500 })
  }
  // TODO (Connect ticket): replace this with the streamText call above.
  return Response.json({ error: 'Not built yet' }, { status: 501 })
}
