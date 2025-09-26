'use server';

/**
 * @fileOverview Incident prioritization flow for CERT analysts.
 *
 * - prioritizeIncident - A function that prioritizes incidents based on severity and impact.
 * - PrioritizeIncidentInput - The input type for the prioritizeIncident function.
 * - PrioritizeIncidentOutput - The return type for the prioritizeIncident function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const PrioritizeIncidentInputSchema = z.object({
  incidentDescription: z
    .string()
    .describe('A detailed description of the cyber incident.'),
  potentialImpact: z
    .string()
    .describe('Description of the potential impact of the incident on the organization.'),
  relevantContext: z
    .string()
    .describe('Any additional relevant context or information about the incident.'),
});
export type PrioritizeIncidentInput = z.infer<typeof PrioritizeIncidentInputSchema>;

const PrioritizeIncidentOutputSchema = z.object({
  priorityScore: z
    .number()
    .describe(
      'A numerical score representing the priority of the incident (e.g., 1-10, where 10 is the highest priority).'
    ),
  priorityLevel: z
    .string()
    .describe(
      'A string indicating the priority level (e.g., Critical, High, Medium, Low).'
    ),
  rationale: z
    .string()
    .describe(
      'A brief explanation of why the incident was assigned the given priority.'
    ),
});
export type PrioritizeIncidentOutput = z.infer<typeof PrioritizeIncidentOutputSchema>;

export async function prioritizeIncident(
  input: PrioritizeIncidentInput
): Promise<PrioritizeIncidentOutput> {
  return prioritizeIncidentFlow(input);
}

const prompt = ai.definePrompt({
  name: 'prioritizeIncidentPrompt',
  input: {schema: PrioritizeIncidentInputSchema},
  output: {schema: PrioritizeIncidentOutputSchema},
  prompt: `You are an expert cybersecurity analyst responsible for prioritizing cyber incidents for a Defence CERT team.

  Based on the incident description, potential impact, and any relevant context, determine a priority score (1-10, 10 being highest), a priority level (Critical, High, Medium, Low), and a rationale for the assigned priority.

  Incident Description: {{{incidentDescription}}}
  Potential Impact: {{{potentialImpact}}}
  Relevant Context: {{{relevantContext}}}

  Respond with a JSON object that contains the priorityScore, priorityLevel, and rationale.
`,
});

const prioritizeIncidentFlow = ai.defineFlow(
  {
    name: 'prioritizeIncidentFlow',
    inputSchema: PrioritizeIncidentInputSchema,
    outputSchema: PrioritizeIncidentOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
