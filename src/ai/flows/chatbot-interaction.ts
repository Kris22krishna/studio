// chatbot-interaction.ts
'use server';

/**
 * @fileOverview A chatbot interaction AI agent.
 *
 * - chatbotInteraction - A function that handles the chatbot interaction process.
 * - ChatbotInteractionInput - The input type for the chatbotInteraction function.
 * - ChatbotInteractionOutput - The return type for the chatbotInteraction function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ChatbotInteractionInputSchema = z.object({
  query: z.string().describe('The user query to the chatbot.'),
});
export type ChatbotInteractionInput = z.infer<typeof ChatbotInteractionInputSchema>;

const ChatbotInteractionOutputSchema = z.object({
  response: z.string().describe('The chatbot response to the user query.'),
});
export type ChatbotInteractionOutput = z.infer<typeof ChatbotInteractionOutputSchema>;

export async function chatbotInteraction(input: ChatbotInteractionInput): Promise<ChatbotInteractionOutput> {
  return chatbotInteractionFlow(input);
}

const prompt = ai.definePrompt({
  name: 'chatbotInteractionPrompt',
  input: {schema: ChatbotInteractionInputSchema},
  output: {schema: ChatbotInteractionOutputSchema},
  prompt: `You are a chatbot designed to answer questions about Learners Digital.

  Learners Digital is a company that provides skilling talent and powers the industry.
  It works with corporate clients and universities to provide recruitment, training, electives, and placement support.
  It has trained many candidates and has campus and hiring partners.
  It was founded in 2021 and has been growing ever since.

  Answer the following question:
  {{query}}`,
});

const chatbotInteractionFlow = ai.defineFlow(
  {
    name: 'chatbotInteractionFlow',
    inputSchema: ChatbotInteractionInputSchema,
    outputSchema: ChatbotInteractionOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
