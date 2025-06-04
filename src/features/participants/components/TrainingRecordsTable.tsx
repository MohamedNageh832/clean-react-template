import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui";
import {
  TrainingSession,
  getTrainingSessions,
} from "@/features/training-sessions";
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import TrainingRecordsTableRow from "./TrainingRecordsTableRow";
import { Loader2 } from "lucide-react";

const TrainingRecordsTable = () => {
  const { id } = useParams();
  const [trainingSessions, setTrainingSessions] = useState<
    TrainingSession[] | null
  >(null);

  useEffect(() => {
    if (!id) return;

    (async () => {
      const sessions = await getTrainingSessions(id);
      setTrainingSessions(sessions);
    })();
  }, [id]);

  return (
    <section className="w-full rounded-lg overflow-hidden border whitespace-nowrap">
      <Table className="whitespace-nowrap">
        <TableHeader>
          <TableRow className="bg-indigo-100">
            <TableHead>التاريخ</TableHead>
            <TableHead>اللعبة</TableHead>
            <TableHead>المستوي</TableHead>
            <TableHead>النتيجة</TableHead>
            <TableHead>الخيارات</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody className="text-sm">
          {trainingSessions ? (
            trainingSessions.length > 0 ? (
              trainingSessions.map((s, i) => (
                <TrainingRecordsTableRow
                  key={`training-reocrds-${i}`}
                  data={s}
                />
              ))
            ) : (
              <TableRow>
                <TableCell colSpan={5}>
                  <p className="flex-center">لا يوجد بيانات سابقة</p>
                </TableCell>
              </TableRow>
            )
          ) : (
            <TableRow>
              <TableCell colSpan={4}>
                <p className="flex-center">
                  <Loader2 /> جار التحميل...
                </p>
              </TableCell>
            </TableRow>
          )}
        </TableBody>
      </Table>
    </section>
  );
};

export default TrainingRecordsTable;
