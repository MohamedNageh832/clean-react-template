import { useSnapshot } from "valtio";
import { participantState } from "../store";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/shared/components/ui";
import ParticipantTableRow from "./ParticipantTableRow";

import { Participant } from "../validation";
import ParticipantsTableSkeleton from "./ParticipantsTableBodySkeleton";
import { useTranslation } from "react-i18next";

const ParticipantsTable = () => {
  const store = useSnapshot(participantState);
  const { t } = useTranslation(["participants", "common"]);

  return (
    <section>
      <section className="max-h-[60vh] rounded-lg overflow-auto border border-hairline max-w-full">
        <Table className="*:whitespace-nowrap">
          <TableHeader>
            <TableRow>
              <TableHead className="cursor-pointer sticky right-0">
                <section className="flex items-center gap-2">
                  {t("participants:participant.name")}
                </section>
              </TableHead>
              <TableHead className="cursor-pointer">
                <section className="flex items-center gap-2">
                  {t("participants:participant.dateOfBirth")}
                </section>
              </TableHead>
              <TableHead className="cursor-pointer">
                <section className="flex items-center gap-2">
                  {t("participants:participant.education")}
                </section>
              </TableHead>
              <TableHead>
                {t("participants:participant.trainingSessions")}
              </TableHead>
              <TableHead>{t("common:table.options")}</TableHead>
            </TableRow>
          </TableHeader>
          {store.status.getParticipants === "loading" ? (
            <ParticipantsTableSkeleton />
          ) : (
            <TableBody>
              {store.participants.length > 0 ? (
                store.participants.map((participant) => (
                  <ParticipantTableRow
                    key={`participant-${participant.id}`}
                    participant={participant as Participant & { age: number }} // TODO: to check the "readonly" error
                  />
                ))
              ) : (
                <TableRow>
                  <TableCell colSpan={6}>
                    <p className="flex-center max-w-[500px] m-auto h-20">
                      {t("participants:noParticipants")}
                    </p>
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          )}
        </Table>
      </section>
    </section>
  );
};

export default ParticipantsTable;
