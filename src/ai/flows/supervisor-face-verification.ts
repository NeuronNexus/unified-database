'use server';

/**
 * @fileOverview Implements face verification for supervisor approval of worker shift logins.
 *
 * - verifyFace - A function that performs face verification against a provided image.
 * - VerifyFaceInput - The input type for the verifyFace function.
 * - VerifyFaceOutput - The return type for the verifyFace function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const VerifyFaceInputSchema = z.object({
  livePhotoDataUri: z
    .string()
    .describe(
      'A photo captured live from the supervisor\'s camera, as a data URI that must include a MIME type and use Base64 encoding. Expected format: \'data:<mimetype>;base64,<encoded_data>\'.' // Corrected the data format description
    ),
  referencePhotoDataUri: z
    .string()
    .describe(
      'A reference photo of the supervisor, as a data URI that must include a MIME type and use Base64 encoding. Expected format: \'data:<mimetype>;base64,<encoded_data>\'.' // Corrected the data format description
    ),
});

export type VerifyFaceInput = z.infer<typeof VerifyFaceInputSchema>;

const VerifyFaceOutputSchema = z.object({
  isMatch: z.boolean().describe('Whether the live photo matches the reference photo.'),
  confidence: z
    .number()
    .describe('The confidence level of the face verification, between 0 and 1.'),
});

export type VerifyFaceOutput = z.infer<typeof VerifyFaceOutputSchema>;

export async function verifyFace(input: VerifyFaceInput): Promise<VerifyFaceOutput> {
  return verifyFaceFlow(input);
}

const verifyFacePrompt = ai.definePrompt({
  name: 'verifyFacePrompt',
  input: {schema: VerifyFaceInputSchema},
  output: {schema: VerifyFaceOutputSchema},
  prompt: `You are an AI face verification expert. Given two images, determine if they are the same person.\n\nConsider factors such as facial features, lighting, and image quality. Output a boolean 'isMatch' indicating whether the faces match, and a confidence score between 0 and 1.\n\nLive Photo: {{media url=livePhotoDataUri}}\nReference Photo: {{media url=referencePhotoDataUri}}`,
});

const verifyFaceFlow = ai.defineFlow(
  {
    name: 'verifyFaceFlow',
    inputSchema: VerifyFaceInputSchema,
    outputSchema: VerifyFaceOutputSchema,
  },
  async input => {
    const {output} = await verifyFacePrompt(input);
    return output!;
  }
);
