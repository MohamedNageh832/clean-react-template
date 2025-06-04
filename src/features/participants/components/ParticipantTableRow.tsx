import { Button, TableCell, TableRow } from "@/shared/components/ui";
import { Gamepad, User } from "lucide-react";
import { FC } from "react";

import { Link } from "react-router-dom";
import { ROUTES } from "@/shared/constants";
import { Participant } from "../validation";

type ParticipantTableRowProps = {
  participant: {
    readonly [K in keyof Participant]: Participant[K];
  } & { readonly medicines: readonly string[] };
};

const ParticipantTableRow: FC<ParticipantTableRowProps> = (props) => {
  const { participant } = props || {};

  return (
    <TableRow className="border-b border-hairline">
      <TableCell className="sticky right-0 bg-indigo-50">
        <Link
          className="flex items-center gap-2"
          to={ROUTES.participants.ui.participant(participant.id)}
        >
          {participant.name}
        </Link>
      </TableCell>
      <TableCell>{participant.dateOfBirth.toISOString()}</TableCell>
      <TableCell>{participant.education}</TableCell>
      <TableCell>{0}</TableCell>
      <TableCell>
        <section className="flex gap-3">
          <Button>
            <Gamepad size={20} />
          </Button>
          <Link to={ROUTES.participants.ui.participant(participant.id)}>
            <Button variant="outline">
              <User size={20} />
            </Button>
          </Link>
        </section>
      </TableCell>
    </TableRow>
  );
};

export default ParticipantTableRow;
