// src/ai/flows/generate-menu-suggestions.ts
'use server';

/**
 * @fileOverview Provides menu suggestions to customers based on their order history, current inventory, and popular items.
 *
 * - generateMenuSuggestions - A function that generates menu suggestions.
 * - GenerateMenuSuggestionsInput - The input type for the generateMenuSuggestions function.
 * - GenerateMenuSuggestionsOutput - The return type for the generateMenuSuggestions function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateMenuSuggestionsInputSchema = z.object({
  customerOrderHistory: z
    .string()
    .describe('The customer order history, including items ordered and dates.'),
  currentInventory: z
    .string()
    .describe('The current restaurant inventory, including ingredients and quantities.'),
  popularMenuItems: z
    .string()
    .describe('The list of popular menu items and their sales figures.'),
  dietaryRestrictions: z
    .string()
    .optional()
    .describe('Any dietary restrictions the customer may have.'),
});
export type GenerateMenuSuggestionsInput = z.infer<
  typeof GenerateMenuSuggestionsInputSchema
>;

const GenerateMenuSuggestionsOutputSchema = z.object({
  suggestedMenuItems: z
    .string()
    .describe('A list of suggested menu items based on the input data.'),
  reasoning: z
    .string()
    .describe('The reasoning behind the menu suggestions.'),
});
export type GenerateMenuSuggestionsOutput = z.infer<
  typeof GenerateMenuSuggestionsOutputSchema
>;

export async function generateMenuSuggestions(
  input: GenerateMenuSuggestionsInput
): Promise<GenerateMenuSuggestionsOutput> {
  return generateMenuSuggestionsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateMenuSuggestionsPrompt',
  input: {schema: GenerateMenuSuggestionsInputSchema},
  output: {schema: GenerateMenuSuggestionsOutputSchema},
  prompt: `You are a restaurant AI assistant that provides menu suggestions to customers based on their order history, current inventory, and popular items.

  Consider the following information to generate menu suggestions:

  Customer Order History: {{{customerOrderHistory}}}
  Current Inventory: {{{currentInventory}}}
  Popular Menu Items: {{{popularMenuItems}}}
  Dietary Restrictions: {{{dietaryRestrictions}}}

  Provide a list of suggested menu items and explain the reasoning behind each suggestion.
  `,
});

const generateMenuSuggestionsFlow = ai.defineFlow(
  {
    name: 'generateMenuSuggestionsFlow',
    inputSchema: GenerateMenuSuggestionsInputSchema,
    outputSchema: GenerateMenuSuggestionsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
