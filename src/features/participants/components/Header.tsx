import {
  FileInput,
  Input,
  Label,
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
} from "@/shared/components/form";
import { ChevronDown, Upload, UserPlus } from "lucide-react";
import {
  Button,
  DropdownMenu,
  DropdownMenuTrigger,
} from "@/shared/components/ui";
import { ChangeEvent } from "react";
import { Participant } from "../validation";
import { uploadParticipants, showCreateParticipantModal } from "../actions";
import { useTranslation } from "react-i18next";

const Header = () => {
  const { t } = useTranslation(["participants", "common"]);
  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {};

  const handleSearchBy = (searchBy: keyof Participant) => {};

  const handleUploadFiles = (e: ChangeEvent<HTMLInputElement>) => {
    if (!e.target.files) return;
    uploadParticipants(e.target.files);
  };

  return (
    <header className="flex flex-col gap-5">
      <h1 className="text-2xl font-bold">{t("participants:title")}</h1>
      <section className="flex flex-col gap-x-8 gap-y-4">
        <section className="flex items-center gap-x-5 gap-y-3">
          <Input
            data-tour="search-input"
            className="bg-secondary min-w-[100px] max-w-[300px] w-full"
            placeholder={t("participants:search")}
            onChange={handleChange}
          />

          <section className="flex items-center gap-2">
            <Label className="whitespace-nowrap max-sm:hidden">
              {t("participants:searchBy")}
            </Label>

            <Select
              defaultValue="name"
              dir="rtl"
              onValueChange={handleSearchBy}
            >
              <SelectTrigger data-tour="search-select">
                <SelectValue placeholder={t("common:choose")} />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="name">
                  {t("participants:participant.name")}
                </SelectItem>
                <SelectItem value="dateOfBirth">
                  {t("participants:participant.dateOfBirth")}
                </SelectItem>
                <SelectItem value="education">
                  {t("participants:participant.education")}
                </SelectItem>
              </SelectContent>
            </Select>
          </section>
        </section>

        <section className="flex items-center gap-x-5 gap-y-3 flex-wrap">
          <Button
            data-tour="create-participant"
            className="flex gap-2"
            onClick={() => showCreateParticipantModal(true)}
          >
            <UserPlus size={16} />{" "}
            <span>{t("participants:actions.createParticipant")}</span>
          </Button>

          <FileInput
            dataTour="upload-participants"
            variant="outline"
            className="flex gap-2"
            onChange={handleUploadFiles}
            multiple
          >
            <Upload size={16} /> <span>{t("common:actions.upload")}</span>
          </FileInput>

          <DropdownMenu dir="rtl">
            <DropdownMenuTrigger asChild>
              <Button
                data-tour="download-button"
                variant="outline"
                className="justify-between w-[120px]"
              >
                {t("common:actions.download")} <ChevronDown size={20} />
              </Button>
            </DropdownMenuTrigger>
          </DropdownMenu>
        </section>
      </section>
    </header>
  );
};

export default Header;
