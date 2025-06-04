import {
  Label,
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/form";
import { Chart, ChartType } from "@/components/ui";
import {
  getTrainingSessions,
  trainingGames,
} from "@/features/training-sessions";
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

const ParticipantTrainingStats = () => {
  const { id } = useParams();
  const [chartType, setChartType] = useState<ChartType>("line");
  const [statsData, setStatsData] = useState<(number | null)[] | null>(null);

  useEffect(() => {
    if (!id) return;

    const loadStatsData = async () => {
      const sessions = await getTrainingSessions(id);
      const data: (number | null)[] = [...Array(12)].map(() => null);
      const filteredSessions = sessions.filter(
        (s) => s.gameData.englishName === trainingGames[0].englishName
      );

      filteredSessions.forEach((s, i) => (data[i] = s.score));
      setStatsData(data);
    };

    loadStatsData();
  }, [id]);

  if (!statsData || !id) return null;

  const handleTrainingNameChange = async (value: string) => {
    const sessions = await getTrainingSessions(id);
    const data: (number | null)[] = [...Array(12)].map(() => null);
    const filteredSessions = sessions.filter(
      (s) => s.gameData.englishName === value
    );

    filteredSessions.forEach((s, i) => (data[i] = s.score));
    setStatsData(data);
  };

  const handleChartTypeChange = (value: ChartType) => {
    setChartType(value);
  };

  return (
    <section className="flex flex-wrap items-center gap-4 p-4 border rounded-lg">
      <section className="flex items-center gap-2">
        <Label className="whitespace-nowrap">اسم التدريب</Label>
        <Select
          defaultValue={trainingGames[0].englishName}
          dir="rtl"
          onValueChange={handleTrainingNameChange}
        >
          <SelectTrigger>
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {trainingGames.map((t) => (
              <SelectItem
                key={`${t.englishName}-training`}
                value={t.englishName}
              >
                {t.arabicName}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </section>

      <section className="flex items-center gap-2">
        <Label className="whitespace-nowrap">نوع الرسم</Label>
        <Select
          dir="rtl"
          value={chartType}
          onValueChange={handleChartTypeChange}
        >
          <SelectTrigger>
            <SelectValue defaultValue={chartType} />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="line">رسم خطي</SelectItem>
            <SelectItem value="bar">رسم عمودي (أعمدة)</SelectItem>
            <SelectItem value="scatter">رسم مبعثر</SelectItem>
          </SelectContent>
        </Select>
      </section>

      {statsData && statsData.filter((v) => v)[0] ? (
        <Chart
          config={{
            type: chartType,
            data: {
              labels: [...Array(12)].map((_, i) => `${i + 1}`),
              datasets: [{ label: "اداء المشارك", data: statsData }],
            },
          }}
        />
      ) : (
        <p className="flex-center w-full p-7 text-sm text-muted-foreground">
          المشارك ليس لدية اي سجل في هذه اللعبة بعد
        </p>
      )}
    </section>
  );
};

export default ParticipantTrainingStats;
