import { UserRound } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuTrigger,
} from "./DropdownMenu";
import { LanguageSwitcher } from "./LanguageSwitcher";
import { useTranslation } from "react-i18next";

const UserButton = () => {
  const { t } = useTranslation(["common"]);
  // const handleLogout = async () => {
  //   navigate(ROUTES.auth.ui.signIn);
  // };

  return (
    <DropdownMenu dir="rtl">
      <DropdownMenuTrigger className="flex-center w-10 h-10 p-3 rounded-full text-secondary bg-foreground">
        <UserRound size={20} />
      </DropdownMenuTrigger>

      <DropdownMenuContent
        align="end"
        className="flex flex-col items-start gap-4 w-[200px] p-5 rounded-md shadow border border-hairline bg-background"
      >
        <section className="flex flex-col gap-3">
          <h6 className="text-sm font-bold">اسم المستخدم</h6>
          <p className="text-sm flex items-center gap-2">
            <span className="text-muted-foreground">
              {t("common:participantsCount")}
            </span>
            0
          </p>
          <LanguageSwitcher nested />
        </section>

        {/* {user.email && (
            <DropdownMenuItem
              onClick={handleLogout}
              className="flex gap-2 text-indigo-1 hover:text-indigo-1/90 cursor-pointer"
            >
              <LogOut size={20} />
              <span>تسجيل الخروج</span>
            </DropdownMenuItem>
          )} */}
      </DropdownMenuContent>
    </DropdownMenu>
  );
};

export { UserButton };
