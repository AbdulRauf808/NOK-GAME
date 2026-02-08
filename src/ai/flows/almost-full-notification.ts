'use server';

/**
 * @fileOverview A flow that determines when to send a push notification to a user when a lottery is nearing completion.
 *
 * - almostFullNotification - A function that determines whether to send a push notification.
 * - AlmostFullNotificationInput - The input type for the almostFullNotification function.
 * - AlmostFullNotificationOutput - The return type for the almostFullNotification function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AlmostFullNotificationInputSchema = z.object({
  lotteryName: z.string().describe('The name of the lottery.'),
  lotteryId: z.string().describe('The ID of the lottery.'),
  percentageFull: z.number().describe('The percentage of tickets that have been sold.'),
  userId: z.string().describe('The ID of the user.'),
});
export type AlmostFullNotificationInput = z.infer<typeof AlmostFullNotificationInputSchema>;

const AlmostFullNotificationOutputSchema = z.object({
  sendNotification: z
    .boolean()
    .describe('Whether or not to send a push notification to the user.'),
  notificationMessage: z
    .string()
    .optional()
    .describe('The message to send to the user in the push notification.'),
});
export type AlmostFullNotificationOutput = z.infer<typeof AlmostFullNotificationOutputSchema>;

export async function almostFullNotification(
  input: AlmostFullNotificationInput
): Promise<AlmostFullNotificationOutput> {
  return almostFullNotificationFlow(input);
}

const almostFullNotificationPrompt = ai.definePrompt({
  name: 'almostFullNotificationPrompt',
  input: {schema: AlmostFullNotificationInputSchema},
  output: {schema: AlmostFullNotificationOutputSchema},
  prompt: `You are a notification service that determines whether to send a push notification to a user when a lottery is nearing completion.

  The lottery is named {{{lotteryName}}} and has ID {{{lotteryId}}}. It is currently {{{percentageFull}}}% full.
  The user has ID {{{userId}}}.

  You should send a push notification if the lottery is more than 80% full but less than 100% full.
  If you send a push notification, the notification message should be encouraging and prompt the user to purchase a ticket before it sells out.
  Do not send a notification if the lottery is less than 80% full or if it is already 100% full.

  Return a JSON object with the following format:
  {
    "sendNotification": boolean,
    "notificationMessage": string
  }`,
});

const almostFullNotificationFlow = ai.defineFlow(
  {
    name: 'almostFullNotificationFlow',
    inputSchema: AlmostFullNotificationInputSchema,
    outputSchema: AlmostFullNotificationOutputSchema,
  },
  async input => {
    const {output} = await almostFullNotificationPrompt(input);
    return output!;
  }
);
