import { Button } from "@/components/ui";
import { participantComplaints } from "@/constants";
import { modalsStore } from "@/features/global-modals";
import {
  ParticipantsComplaints,
  getParticipant,
  Participant,
  participantsState,
} from "@/features/participants";
import { updateValues } from "@/features/training-sessions";
import { calculateAge } from "@/utils";
import { Gamepad2, User } from "lucide-react";
import { useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { useSnapshot } from "valtio";

const ParticipantDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { participants } = useSnapshot(participantsState);
  const participant = participants.filter((p) => p.id === id)[0];
  const { mutations } = useSnapshot(modalsStore);

  useEffect(() => {
    if (participant) return;

    (async () => {
      mutations.showLoadingModal(true, {
        message: "جار تحميل بيانات المشارك...",
      });
      const participantData =
        (participants.filter(
          (p) => p.id === id
        )[0] as unknown as Participant) || (await getParticipant({ id }));

      if (!participantData) return navigate(-1);
      mutations.showLoadingModal(false);
    })();
  }, [participant, navigate, id, participants, mutations]);

  const handleTrainParticipant = () => {
    mutations.showPickTrainingGameModal(true, {
      onPickingGame: () => updateValues({ participantId: id }),
    });
  };

  if (!participant) return null;

  return (
    <section className="flex shrink-0 flex-col gap-3 w-[390px] max-md:w-full">
      <header className="flex gap-3 p-5 border rounded-lg">
        <section className="flex-center size-[100px] rounded-full border">
          <User size={80} strokeWidth={1} />
        </section>
        <section className="flex flex-col gap-3">
          <h4 className="text-xl font-bold">{participant.name}</h4>
          <section>
            <Button
              className="flex items-center gap-2 text-base"
              onClick={handleTrainParticipant}
            >
              <Gamepad2 size={24} /> تدريب
            </Button>
          </section>
        </section>
      </header>

      <section className="flex flex-col gap-3 p-5 rounded-lg border text-sm">
        <section className="flex gap-4">
          <p className="text-muted-foreground w-[120px]">العمر</p>
          <span>{calculateAge(participant.dateOfBirth).years}</span>
        </section>

        <section className="flex gap-4">
          <p className="text-muted-foreground w-[120px]">المؤهل الدراسي</p>{" "}
          <span>{participant.education}</span>
        </section>

        <section className="flex gap-4">
          <p className="text-muted-foreground w-[120px]">المهنة</p>{" "}
          <span>{participant.occupation}</span>
        </section>

        <section className="flex gap-4">
          <p className="text-muted-foreground w-[120px]">الحالة الاجتماعية</p>{" "}
          <span>{participant.maritalStatus}</span>
        </section>

        <section className="flex gap-4">
          <p className="text-muted-foreground w-[120px]">عادات خاصة</p>{" "}
          <span>{participant.specialHabits}</span>
        </section>

        <section className="flex gap-4">
          <p className="text-muted-foreground w-[120px]">يتناول علاج</p>{" "}
          <span>{participant.takesMedicine ? "نعم" : "لا"}</span>
        </section>

        <section className="flex gap-4">
          <p className="text-muted-foreground w-[120px]">العلاج</p>{" "}
          <span>{participant.medicines.join(" - ") || "لا يوجد"}</span>
        </section>

        <section className="flex gap-4">
          <p className="text-muted-foreground w-[120px]">يشكو من</p>
          <span>
            {(
              Object.keys(
                participant.complaints
              ) as (keyof ParticipantsComplaints)[]
            )
              .filter((c) => participant.complaints[c])
              .map((c) =>
                participant.complaints[c] ? participantComplaints.get(c) : ""
              )
              .join(" - ")}
          </span>
        </section>
      </section>
    </section>
  );
};

export default ParticipantDetails;
