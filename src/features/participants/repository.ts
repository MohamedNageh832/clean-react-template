import { Repository } from "@/shared/repository";
import { Participant } from "./validation";
import { localDB } from "@/shared/config";

export class ParticipantRepository extends Repository<Participant> {
  constructor() {
    super(localDB.participants);
  }
}
