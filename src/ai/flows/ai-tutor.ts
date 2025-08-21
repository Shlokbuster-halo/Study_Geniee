'use server';

/**
 * @fileOverview Implements the AI Tutor flow, which answers user questions based on uploaded documents.
 *
 * - aiTutor - A function that handles the AI tutoring process.
 * - AiTutorInput - The input type for the aiTutor function.
 * - AiTutorOutput - The return type for the aiTutor function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AiTutorInputSchema = z.object({
  question: z.string().describe('The question asked by the user.'),
  documentContent: z.string().describe('The content of the document(s) the user is asking about.'),
});
export type AiTutorInput = z.infer<typeof AiTutorInputSchema>;

const AiTutorOutputSchema = z.object({
  answer: z.string().describe('The answer to the user question, based on the provided document content.'),
});
export type AiTutorOutput = z.infer<typeof AiTutorOutputSchema>;

export async function aiTutor(input: AiTutorInput): Promise<AiTutorOutput> {
  return aiTutorFlow(input);
}

const prioritizeFactsTool = ai.defineTool({
  name: 'prioritizeFacts',
  description: 'Prioritizes the important facts from the document content to generate a relevant response to the question.',
  inputSchema: z.object({
    documentContent: z.string().describe('The content of the document.'),
    question: z.string().describe('The question asked by the user.'),
  }),
  outputSchema: z.string().describe('The prioritized facts from the document content.'),
},
async (input) => {
  // Placeholder implementation: simply return the document content for now
  return input.documentContent;
});

const aiTutorPrompt = ai.definePrompt({
  name: 'aiTutorPrompt',
  tools: [prioritizeFactsTool],
  input: {schema: AiTutorInputSchema},
  output: {schema: AiTutorOutputSchema},
  prompt: `You are an AI tutor. Answer the user's question based on the following document content. Use the prioritizeFacts tool to identify the most important information from the document content.

Question: {{{question}}}

Document Content: {{#tool_use 'prioritizeFacts' question=question documentContent=documentContent}}{{/tool_use}}`,
});

const aiTutorFlow = ai.defineFlow(
  {
    name: 'aiTutorFlow',
    inputSchema: AiTutorInputSchema,
    outputSchema: AiTutorOutputSchema,
  },
  async input => {
    const {output} = await aiTutorPrompt(input);
    return output!;
  }
);
