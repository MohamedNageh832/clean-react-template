// Types and validations

import { COMPLAINTS, GENDER } from "@/shared/constants";
import { z } from "zod";
import { MARITAL_STATUS, SPECIAL_HABITS } from "./constants";

const newParticipantStepOneSchema = z.object({
  name: z.string().min(8),
  dateOfBirth: z.coerce.date(),
  gender: z.enum(GENDER),
  maritalStatus: z.enum(MARITAL_STATUS),
});

const newParticipantStepTwoSchema = z.object({
  occupation: z.string().min(3),
  education: z.string().min(3),
  specialHabits: z.enum(SPECIAL_HABITS),
});

const newParticipantStepThreeSchema = z.object({
  complaints: z.array(z.enum(COMPLAINTS)).default([]),
  takesMedicine: z.boolean(),
  medicines: z.array(z.string()),
});

const createParticipantInputSchema = z.object({
  ...newParticipantStepOneSchema.shape,
  ...newParticipantStepTwoSchema.shape,
  ...newParticipantStepThreeSchema.shape,
});

const participantSchema = z.object({
  id: z.string().length(26),
  ...newParticipantStepOneSchema.shape,
  ...newParticipantStepTwoSchema.shape,
  ...newParticipantStepThreeSchema.shape,
  dateOfBirth: z.coerce.date(),
  createdAt: z.coerce.date(),
  updatedAt: z.coerce.date(),
});

type Participant = z.infer<typeof participantSchema>;
type CreateParticipantInput = z.infer<typeof createParticipantInputSchema>;

export {
  createParticipantInputSchema,
  newParticipantStepOneSchema,
  newParticipantStepTwoSchema,
  newParticipantStepThreeSchema,
  participantSchema,
};

export type { Participant, CreateParticipantInput };
