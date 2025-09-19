'use server';

/**
 * @fileOverview Creates a donation record linking a donor to a hospital.
 *
 * - createDonation - A function that creates a new donation record.
 * - CreateDonationInput - The input type for the createDonation function.
 * - CreateDonationOutput - The return type for the createDonation function.
 */

import {z} from 'genkit';
import {doc, setDoc, collection} from 'firebase/firestore';
import {db} from '@/lib/firebase/config';

const CreateDonationInputSchema = z.object({
  donorId: z.string().describe('The UID of the donor.'),
  hospitalId: z.string().describe('The UID of the hospital.'),
  donationType: z.enum(['blood', 'organ', 'platelets']).describe('The type of donation.'),
  donationDate: z.string().describe('The date of the donation in ISO 8601 format.'),
});
export type CreateDonationInput = z.infer<typeof CreateDonationInputSchema>;

const CreateDonationOutputSchema = z.object({
  donationId: z.string().describe('The ID of the newly created donation record.'),
  success: z.boolean().describe('Whether the creation was successful.'),
});
export type CreateDonationOutput = z.infer<typeof CreateDonationOutputSchema>;

export async function createDonation(input: CreateDonationInput): Promise<CreateDonationOutput> {
  try {
    const donationsCol = collection(db, 'donations');
    const donationRef = doc(donationsCol); // Create a new document with a random ID

    await setDoc(donationRef, {
      ...input,
      createdAt: new Date(),
    });

    return { donationId: donationRef.id, success: true };
  } catch (error) {
    console.error('Error creating donation:', error);
    return { donationId: '', success: false };
  }
}
