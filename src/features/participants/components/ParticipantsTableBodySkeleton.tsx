import {
  Skeleton,
  TableBody,
  TableCell,
  TableRow,
} from "@/shared/components/ui";

const ParticipantsTableBodySkeleton = () => {
  return (
    <TableBody>
      {[...Array(4)].map((_, i) => (
        <TableRow key={`participants-table-sk-r-${i}`}>
          {[...Array(4)].map((_, j) => (
            <TableCell key={`participants-table-sk-c-${j}`}>
              <Skeleton className="h-4 w-full" />
            </TableCell>
          ))}

          <TableCell>
            <section className="flex gap-3">
              {[...Array(2)].map((_, k) => (
                <Skeleton
                  key={`participants-table-sk-b-${k}`}
                  className="h-[40px] w-[53px] rounded-full"
                />
              ))}
            </section>
          </TableCell>
        </TableRow>
      ))}
    </TableBody>
  );
};

export default ParticipantsTableBodySkeleton;
