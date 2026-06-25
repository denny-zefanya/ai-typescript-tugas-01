import z from "zod";
import { createParsedCompletion } from "@anvia/core";
import { getModel } from "./utils/utils.js";

const meetingTranscript = `
Maya: We need the onboarding redesign ready before the July pilot.
Rafi: Engineering can finish the new welcome flow by June 28, but analytics
tracking may slip if the event names keep changing.
Nina: Customer success needs a help center article and a short email template.
Maya: Decision: use the simpler two-step onboarding for the pilot. We will not
ship the referral prompt yet.
Rafi: Risk: the billing API sandbox has been unstable this week, so QA could be
blocked.
Nina: I can draft the help article by Friday. Maya, please confirm the pilot
customer list by tomorrow.
Maya: Good. Rafi owns the welcome flow. Nina owns customer comms. I will handle
pilot customer selection.
`;

const MeetingFilterSchema = z.object({
  decisions: z.array(
    z.object({
      decision: z.string(),
      reason: z.string(),
    }),
  ),
  risks: z.array(
    z.object({
      risk: z.string(),
      impact: z.string(),
      mitigation: z.string(),
    }),
  ),
  actionItems: z.array(
    z.object({
      owner: z.string(),
      task: z.string(),
      dueDate: z.string().describe("Use NONE when no due date is stated"),
      priority: z.enum(["low", "medium", "high"]),
    }),
  ),
});

const meetingFilter = await createParsedCompletion(getModel(), {
  instructions: `
    Extract decisions, risks, and action items from the meeting transcript.
    Only include information supported by the transcript. Use concise wording.
    If a due date is missing, return NONE.
  `,
  input: meetingTranscript,
  schema: MeetingFilterSchema,
});

console.log(meetingFilter.data);