import { participantState } from "../store";

export const showCreateParticipantModal = (show: boolean) => {
  participantState.showCreateModal = show;
};
