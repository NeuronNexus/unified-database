'use server';

/**
 * @fileOverview This flow provides a risk assessment for on-shift workers based on a safe-score algorithm.
 *
 * - assessWorkerRisk - A function that takes worker information and returns a risk assessment.
 * - AssessWorkerRiskInput - The input type for the assessWorkerRisk function.
 * - AssessWorkerRiskOutput - The return type for the assessWorkerRisk function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AssessWorkerRiskInputSchema = z.object({
  workerId: z.string().describe('The unique identifier of the worker.'),
  company: z.string().describe('The company the worker is employed by.'),
  shiftStatus: z.string().describe('The current shift status of the worker.'),
  location: z
    .object({
      latitude: z.number().describe('The latitude of the worker.'),
      longitude: z.number().describe('The longitude of the worker.'),
    })
    .describe('The current location of the worker.'),
  historicalRiskData: z
    .string()
    .describe(
      'Historical data of the worker risk score based on previous shifts.'
    ),
});
export type AssessWorkerRiskInput = z.infer<typeof AssessWorkerRiskInputSchema>;

const AssessWorkerRiskOutputSchema = z.object({
  riskScore: z
    .number()
    .describe(
      'A numerical score indicating the risk level associated with the worker (0-100).'
    ),
  riskLevel: z
    .string()
    .describe(
      'A qualitative risk level (Low, Medium, High) based on the risk score.'
    ),
  riskFactors: z
    .array(z.string())
    .describe('A list of factors contributing to the risk score.'),
  recommendations: z
    .array(z.string())
    .describe('Recommendations for police officers based on the risk assessment.'),
});
export type AssessWorkerRiskOutput = z.infer<typeof AssessWorkerRiskOutputSchema>;

export async function assessWorkerRisk(input: AssessWorkerRiskInput): Promise<AssessWorkerRiskOutput> {
  return assessWorkerRiskFlow(input);
}

const prompt = ai.definePrompt({
  name: 'assessWorkerRiskPrompt',
  input: {schema: AssessWorkerRiskInputSchema},
  output: {schema: AssessWorkerRiskOutputSchema},
  prompt: `You are an AI assistant designed to assess the risk level of on-shift workers for police officers.

  Analyze the following information about the worker:
  - Worker ID: {{{workerId}}}
  - Company: {{{company}}}
  - Shift Status: {{{shiftStatus}}}
  - Location: Latitude {{{location.latitude}}}, Longitude {{{location.longitude}}}
  - Historical Risk Data: {{{historicalRiskData}}}

  Based on this information, determine the risk score (0-100), risk level (Low, Medium, High), risk factors, and recommendations for police officers.

  Consider factors such as the worker's historical risk data, current location, and shift status.

  Provide your assessment in the following format:
  {
    "riskScore": <numerical_score>,
    "riskLevel": <"Low" | "Medium" | "High">,
    "riskFactors": [<list_of_risk_factors>],
    "recommendations": [<list_of_recommendations>]
  }`,
});

const assessWorkerRiskFlow = ai.defineFlow(
  {
    name: 'assessWorkerRiskFlow',
    inputSchema: AssessWorkerRiskInputSchema,
    outputSchema: AssessWorkerRiskOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
