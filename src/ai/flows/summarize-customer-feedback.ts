'use server';

/**
 * @fileOverview Summarizes customer feedback from service evaluations.
 *
 * - summarizeCustomerFeedback - A function that summarizes customer feedback.
 * - SummarizeCustomerFeedbackInput - The input type for the summarizeCustomerFeedback function.
 * - SummarizeCustomerFeedbackOutput - The return type for the summarizeCustomerFeedback function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SummarizeCustomerFeedbackInputSchema = z.object({
  feedback: z.string().describe('Customer feedback from service evaluations.'),
});

export type SummarizeCustomerFeedbackInput = z.infer<
  typeof SummarizeCustomerFeedbackInputSchema
>;

const SummarizeCustomerFeedbackOutputSchema = z.object({
  summary: z.string().describe('A summary of the customer feedback.'),
  improvementAreas: z
    .string()
    .describe('Areas for improvement based on the feedback.'),
});

export type SummarizeCustomerFeedbackOutput = z.infer<
  typeof SummarizeCustomerFeedbackOutputSchema
>;

export async function summarizeCustomerFeedback(
  input: SummarizeCustomerFeedbackInput
): Promise<SummarizeCustomerFeedbackOutput> {
  return summarizeCustomerFeedbackFlow(input);
}

const summarizeCustomerFeedbackPrompt = ai.definePrompt({
  name: 'summarizeCustomerFeedbackPrompt',
  input: {schema: SummarizeCustomerFeedbackInputSchema},
  output: {schema: SummarizeCustomerFeedbackOutputSchema},
  prompt: `You are a restaurant manager analyzing customer feedback to identify areas for improvement.

  Summarize the following customer feedback and identify key areas for improvement.

  Feedback: {{{feedback}}}

  Summary:
  Areas for Improvement: `,
});

const summarizeCustomerFeedbackFlow = ai.defineFlow(
  {
    name: 'summarizeCustomerFeedbackFlow',
    inputSchema: SummarizeCustomerFeedbackInputSchema,
    outputSchema: SummarizeCustomerFeedbackOutputSchema,
  },
  async input => {
    const {output} = await summarizeCustomerFeedbackPrompt(input);
    return output!;
  }
);
