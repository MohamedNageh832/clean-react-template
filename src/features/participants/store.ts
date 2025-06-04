import { proxy } from "valtio";
import { CreateParticipantInput, Participant } from "./validation";
import { FetchStatus, MultiStepFormState } from "@/shared/types";

type ParticipantAction =
  | "createParicipant"
  | "getParticipants"
  | "deleteParticipant";

const createInitialCreateFormState =
  (): MultiStepFormState<CreateParticipantInput> => ({
    values: {
      name: "",
      dateOfBirth: new Date("2010-1-1"),
      gender: "male",
      maritalStatus: "single",
      occupation: "",
      education: "",
      specialHabits: "non-smoker",
      complaints: [],
      takesMedicine: false,
      medicines: [],
    },
    status: "idle",
    errors: {},
    currentStep: 0,
  });

type ParticipantState = {
  participants: Participant[];
  createForm: MultiStepFormState<CreateParticipantInput>;
  status: Record<ParticipantAction, FetchStatus>;
  showCreateModal: boolean;
};

const createInitialState = (): ParticipantState => ({
  participants: [],
  createForm: createInitialCreateFormState(),
  status: {
    createParicipant: "idle",
    getParticipants: "idle",
    deleteParticipant: "idle",
  },
  showCreateModal: false,
});

export const participantState = proxy(createInitialState());
