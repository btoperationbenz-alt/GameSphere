'use server';
/**
 * @fileOverview This file defines a Genkit flow for providing personalized game recommendations.
 *
 * - personalizedGameRecommendations - A function that takes user preferences and browsing history as input and returns personalized game recommendations.
 * - PersonalizedGameRecommendationsInput - The input type for the personalizedGameRecommendations function.
 * - PersonalizedGameRecommendationsOutput - The output type for the personalizedGameRecommendations function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const PersonalizedGameRecommendationsInputSchema = z.object({
  browsingHistory: z
    .string()
    .describe("A summary of the user's past game browsing activity, including titles, genres, and platforms."),
  preferences: z
    .string()
    .describe('A description of the user’s stated gaming preferences, such as preferred genres, styles, or features.'),
});
export type PersonalizedGameRecommendationsInput = z.infer<typeof PersonalizedGameRecommendationsInputSchema>;

const PersonalizedGameRecommendationsOutputSchema = z.object({
  recommendations: z
    .string()
    .describe('A list of game recommendations tailored to the user’s browsing history and preferences.'),
});
export type PersonalizedGameRecommendationsOutput = z.infer<typeof PersonalizedGameRecommendationsOutputSchema>;

export async function personalizedGameRecommendations(
  input: PersonalizedGameRecommendationsInput
): Promise<PersonalizedGameRecommendationsOutput> {
  return personalizedGameRecommendationsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'personalizedGameRecommendationsPrompt',
  input: {schema: PersonalizedGameRecommendationsInputSchema},
  output: {schema: PersonalizedGameRecommendationsOutputSchema},
  prompt: `Based on the user's browsing history: {{{browsingHistory}}} and stated preferences: {{{preferences}}},
  recommend a list of online games that they might enjoy. Explain why each game is a good fit for the user.
  Format as a list of game titles and brief explanations.
  `,
});

const personalizedGameRecommendationsFlow = ai.defineFlow(
  {
    name: 'personalizedGameRecommendationsFlow',
    inputSchema: PersonalizedGameRecommendationsInputSchema,
    outputSchema: PersonalizedGameRecommendationsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
