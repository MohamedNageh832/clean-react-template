import { TableCell, TableRow } from "@/components/ui";
import { TrainingSession } from "@/features/training-sessions";
import { cn } from "@/lib/utils";
import { getTimeDifference } from "@/utils";
import { ChevronDown, ChevronUp } from "lucide-react";
import { useState } from "react";

type TrainingRecordsTableRowProps = {
  data: TrainingSession;
};

const TrainingRecordsTableRow = (props: TrainingRecordsTableRowProps) => {
  const { data } = props || {};
  const [isExpanded, setIsExpanded] = useState(false);

  if (!data) return null;

  return (
    <>
      <TableRow>
        <TableCell>
          {new Date(data.startDateTime as string).toLocaleDateString()}
        </TableCell>
        <TableCell>{data.gameData.arabicName}</TableCell>
        <TableCell>
          {data.gameData.level?.text || "لا يوجد مستويات في هذا اللعبة"}
        </TableCell>
        <TableCell>
          {data.score} من {data.total}
        </TableCell>
        <TableCell
          className="hover:bg-indigo-50"
          onClick={() => setIsExpanded((p) => !p)}
        >
          <section className="size-full flex-center">
            {isExpanded ? <ChevronUp /> : <ChevronDown />}
          </section>
        </TableCell>
      </TableRow>
      <TableRow>
        <TableCell colSpan={5} className="p-0">
          <section
            className={cn(
              "p-0 flex gap-16 flex-wrap text-sm h-0 overflow-hidden bg-secondary",
              isExpanded && "h-[90px] p-5"
            )}
          >
            <section className="flex flex-col gap-2">
              <h5 className="font-bold text-muted-foreground">وقت البداية</h5>
              <p dir="ltr">
                {new Date(data.startDateTime).toLocaleTimeString()}
              </p>
            </section>

            <section className="flex flex-col gap-2">
              <h5 className="font-bold text-muted-foreground">وقت النهاية</h5>
              <p dir="ltr">{new Date(data.endDateTime).toLocaleTimeString()}</p>
            </section>

            <section className="flex flex-col gap-2">
              <h5 className="font-bold text-muted-foreground">مدة الجلسة</h5>
              <p>{getTimeDifference(data.startDateTime, data.endDateTime)}</p>
            </section>
          </section>
        </TableCell>
      </TableRow>
    </>
  );
};

export default TrainingRecordsTableRow;
