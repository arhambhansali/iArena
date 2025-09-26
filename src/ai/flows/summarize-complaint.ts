'use server';

/**
 * @fileOverview This file defines a Genkit flow for summarizing lengthy incident reports.
 *
 * - summarizeComplaint - A function that takes a lengthy incident report and returns a concise summary.
 * - SummarizeComplaintInput - The input type for the summarizeComplaint function, containing the report text.
 * - SummarizeComplaintOutput - The return type for the summarizeComplaint function, containing the summary text.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SummarizeComplaintInputSchema = z.object({
  report: z
    .string()
    .describe('The full text of the incident report to be summarized.'),
});
export type SummarizeComplaintInput = z.infer<typeof SummarizeComplaintInputSchema>;

const SummarizeComplaintOutputSchema = z.object({
  summary: z
    .string()
    .describe('A concise summary of the key details of the incident report.'),
});
export type SummarizeComplaintOutput = z.infer<typeof SummarizeComplaintOutputSchema>;

export async function summarizeComplaint(input: SummarizeComplaintInput): Promise<SummarizeComplaintOutput> {
  return summarizeComplaintFlow(input);
}

const summarizeComplaintPrompt = ai.definePrompt({
  name: 'summarizeComplaintPrompt',
  input: {schema: SummarizeComplaintInputSchema},
  output: {schema: SummarizeComplaintOutputSchema},
  prompt: `Summarize the following incident report, extracting the key details and providing a concise overview for a security analyst:

  {{{report}}}`,
});

const summarizeComplaintFlow = ai.defineFlow(
  {
    name: 'summarizeComplaintFlow',
    inputSchema: SummarizeComplaintInputSchema,
    outputSchema: SummarizeComplaintOutputSchema,
  },
  async input => {
    const {output} = await summarizeComplaintPrompt(input);
    return output!;
  }
);
