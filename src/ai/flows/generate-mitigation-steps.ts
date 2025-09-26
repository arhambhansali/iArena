// src/ai/flows/generate-mitigation-steps.ts
'use server';
/**
 * @fileOverview Generates mitigation steps for a given cyber incident report.
 *
 * - generateMitigationSteps - A function that generates mitigation steps based on incident details.
 * - GenerateMitigationStepsInput - The input type for the generateMitigationSteps function.
 * - GenerateMitigationStepsOutput - The return type for the generateMitigationSteps function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateMitigationStepsInputSchema = z.object({
  incidentReport: z.string().describe('A detailed report of the cyber incident.'),
  threatAnalysis: z.string().describe('The AI threat analysis of the incident.'),
});
export type GenerateMitigationStepsInput = z.infer<typeof GenerateMitigationStepsInputSchema>;

const GenerateMitigationStepsOutputSchema = z.object({
  mitigationSteps: z.string().describe('A list of recommended mitigation steps for the incident.'),
});
export type GenerateMitigationStepsOutput = z.infer<typeof GenerateMitigationStepsOutputSchema>;

export async function generateMitigationSteps(input: GenerateMitigationStepsInput): Promise<GenerateMitigationStepsOutput> {
  return generateMitigationStepsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateMitigationStepsPrompt',
  input: {schema: GenerateMitigationStepsInputSchema},
  output: {schema: GenerateMitigationStepsOutputSchema},
  prompt: `You are a cybersecurity expert responsible for providing mitigation steps for cyber incidents.

  Based on the incident report and the AI threat analysis, generate a list of recommended mitigation steps.

  Incident Report: {{{incidentReport}}}
  AI Threat Analysis: {{{threatAnalysis}}}

  Mitigation Steps:`,
});

const generateMitigationStepsFlow = ai.defineFlow(
  {
    name: 'generateMitigationStepsFlow',
    inputSchema: GenerateMitigationStepsInputSchema,
    outputSchema: GenerateMitigationStepsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
