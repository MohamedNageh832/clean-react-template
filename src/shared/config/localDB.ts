import { Participant } from "@/features/participants";
import { Dexie, Table } from "dexie";

export const localDB = new Dexie("MIND_QUIZ_APP") as Dexie & {
  participants: Table<Participant, string>;
};

localDB.version(1).stores({
  participant: "id, name",
});
