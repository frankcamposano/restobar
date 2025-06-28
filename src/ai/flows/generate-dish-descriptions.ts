'use server';

/**
 * @fileOverview This file defines a Genkit flow for generating compelling dish descriptions based on ingredients and cuisine style.
 *
 * - generateDishDescription - A function that triggers the dish description generation flow.
 * - GenerateDishDescriptionInput - The input type for the generateDishDescription function.
 * - GenerateDishDescriptionOutput - The return type for the generateDishDescription function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateDishDescriptionInputSchema = z.object({
  dishName: z.string().describe('The name of the dish.'),
  ingredients: z.string().describe('A comma-separated list of ingredients in the dish.'),
  cuisineStyle: z.string().describe('The style of cuisine (e.g., Italian, Mexican, Indian).'),
});

export type GenerateDishDescriptionInput = z.infer<
  typeof GenerateDishDescriptionInputSchema
>;

const GenerateDishDescriptionOutputSchema = z.object({
  description: z
    .string()
    .describe('A compelling and descriptive text for the dish.'),
});

export type GenerateDishDescriptionOutput = z.infer<
  typeof GenerateDishDescriptionOutputSchema
>;

export async function generateDishDescription(
  input: GenerateDishDescriptionInput
): Promise<GenerateDishDescriptionOutput> {
  return generateDishDescriptionFlow(input);
}

const generateDishDescriptionPrompt = ai.definePrompt({
  name: 'generateDishDescriptionPrompt',
  input: {schema: GenerateDishDescriptionInputSchema},
  output: {schema: GenerateDishDescriptionOutputSchema},
  prompt: `You are a creative restaurant menu writer.

  Based on the provided dish name, ingredients, and cuisine style, generate a compelling and mouth-watering description for the dish that will entice customers.

  Dish Name: {{{dishName}}}
  Ingredients: {{{ingredients}}}
  Cuisine Style: {{{cuisineStyle}}}
  `,
});

const generateDishDescriptionFlow = ai.defineFlow(
  {
    name: 'generateDishDescriptionFlow',
    inputSchema: GenerateDishDescriptionInputSchema,
    outputSchema: GenerateDishDescriptionOutputSchema,
  },
  async input => {
    const {output} = await generateDishDescriptionPrompt(input);
    return output!;
  }
);
