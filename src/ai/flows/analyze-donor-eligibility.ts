'use server';

/**
 * @fileOverview Analyzes donor eligibility based on health details provided by the donor.
 *
 * - analyzeDonorEligibility - A function that analyzes donor eligibility.
 * - AnalyzeDonorEligibilityInput - The input type for the analyzeDonorEligibility function.
 * - AnalyzeDonorEligibilityOutput - The return type for the analyzeDonorEligibility function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AnalyzeDonorEligibilityInputSchema = z.object({
  healthDetails: z
    .string()
    .describe('Comprehensive health details of the donor including medical history, current conditions, and lifestyle.'),
});
export type AnalyzeDonorEligibilityInput = z.infer<typeof AnalyzeDonorEligibilityInputSchema>;

const AnalyzeDonorEligibilityOutputSchema = z.object({
  isEligible: z
    .boolean()
    .describe('A boolean indicating whether the donor is likely eligible based on the provided health details.'),
  flaggedIssues: z
    .string()
    .describe('A detailed explanation of any potential health issues that might affect donor eligibility.'),
});
export type AnalyzeDonorEligibilityOutput = z.infer<typeof AnalyzeDonorEligibilityOutputSchema>;

export async function analyzeDonorEligibility(input: AnalyzeDonorEligibilityInput): Promise<AnalyzeDonorEligibilityOutput> {
  return analyzeDonorEligibilityFlow(input);
}

const analyzeDonorEligibilityPrompt = ai.definePrompt({
  name: 'analyzeDonorEligibilityPrompt',
  input: {schema: AnalyzeDonorEligibilityInputSchema},
  output: {schema: AnalyzeDonorEligibilityOutputSchema},
  prompt: `You are an AI assistant specializing in analyzing donor health details to determine eligibility for blood or organ donation.

  Based on the health details provided, assess the donor's eligibility and flag any potential issues.

  Health Details: {{{healthDetails}}}

  Consider factors such as medical history, current health conditions, and lifestyle choices.

  Provide a boolean value for isEligible, where true indicates the donor is likely eligible, and false indicates potential ineligibility.
  If the donor is not eligible or has potential issues, provide a detailed explanation in flaggedIssues.
  Be as detailed as possible in flaggedIssues and cite specific concerns regarding donation eligibility.
  `,
});

const analyzeDonorEligibilityFlow = ai.defineFlow(
  {
    name: 'analyzeDonorEligibilityFlow',
    inputSchema: AnalyzeDonorEligibilityInputSchema,
    outputSchema: AnalyzeDonorEligibilityOutputSchema,
  },
  async input => {
    const {output} = await analyzeDonorEligibilityPrompt(input);
    return output!;
  }
);
