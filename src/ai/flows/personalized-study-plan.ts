'use server';

/**
 * @fileOverview Personalized study plan generator.
 *
 * - generatePersonalizedStudyPlan - A function that generates a personalized study plan.
 * - PersonalizedStudyPlanInput - The input type for the generatePersonalizedStudyPlan function.
 * - PersonalizedStudyPlanOutput - The return type for the generatePersonalizedStudyPlan function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const PersonalizedStudyPlanInputSchema = z.object({
  uploadedContentSummary: z
    .string()
    .describe('A summary of the content uploaded by the user.'),
  subjectInterests: z.array(z.string()).describe('A list of subjects the user is interested in.'),
  performanceData: z
    .string()
    .optional()
    .describe('Optional data about the user performance in different subjects.'),
});
export type PersonalizedStudyPlanInput = z.infer<typeof PersonalizedStudyPlanInputSchema>;

const PersonalizedStudyPlanOutputSchema = z.object({
  studyPlan: z.string().describe('A personalized study plan for the user.'),
});
export type PersonalizedStudyPlanOutput = z.infer<typeof PersonalizedStudyPlanOutputSchema>;

export async function generatePersonalizedStudyPlan(
  input: PersonalizedStudyPlanInput
): Promise<PersonalizedStudyPlanOutput> {
  return personalizedStudyPlanFlow(input);
}

const suggestLearningPaths = ai.defineTool({
  name: 'suggestLearningPaths',
  description: 'Suggests optimal learning paths and strategies for improvement based on user data.',
  inputSchema: z.object({
    uploadedContentSummary: z.string().describe('Summary of user uploaded content.'),
    subjectInterests: z.array(z.string()).describe('Subjects user is interested in.'),
    performanceData: z.string().optional().describe('User performance data in different subjects.'),
  }),
  outputSchema: z.string(),
},
async (input) => {
  // Placeholder for tool implementation.  In a real implementation, this tool
  // would analyze the input data and generate a tailored learning path.
  return `Based on your content and interests in ${input.subjectInterests.join(`, `)}, focus on areas where you need improvement.`;
});

const prompt = ai.definePrompt({
  name: 'personalizedStudyPlanPrompt',
  tools: [suggestLearningPaths],
  input: {schema: PersonalizedStudyPlanInputSchema},
  output: {schema: PersonalizedStudyPlanOutputSchema},
  prompt: `You are an AI study assistant.  Based on the user's uploaded content, their subject interests, and their performance data, you must create a personalized study plan for the user.

Uploaded Content Summary: {{{uploadedContentSummary}}}
Subject Interests: {{#each subjectInterests}}{{{this}}}{{#unless @last}}, {{/unless}}{{/each}}
Performance Data: {{{performanceData}}}

Use the suggestLearningPaths tool to get specific suggestions.

Study Plan:`,
});

const personalizedStudyPlanFlow = ai.defineFlow(
  {
    name: 'personalizedStudyPlanFlow',
    inputSchema: PersonalizedStudyPlanInputSchema,
    outputSchema: PersonalizedStudyPlanOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
