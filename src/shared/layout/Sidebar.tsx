import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/shared/components/ui";
import { AlignJustify } from "lucide-react";
import Logo from "./Logo";
import { Link, useLocation } from "react-router-dom";
import { cn } from "@/shared/utils";
import { ROUTES } from "../constants";
import { useNavigationLinks } from "../hooks";

const Sidebar = () => {
  const { pathname } = useLocation();
  const links = useNavigationLinks();

  return (
    <Sheet>
      <SheetTrigger className="sm:hidden">
        <AlignJustify size={32} strokeWidth={1.5} />
      </SheetTrigger>
      <SheetContent className="flex flex-col gap-5 w-full max-w-[80%] pt-8">
        <SheetHeader>
          <SheetTitle>
            <SheetClose asChild>
              <Link to={ROUTES.home.ui.root}>
                <Logo className="fill-indigo-1" />
              </Link>
            </SheetClose>
          </SheetTitle>
          <SheetDescription className="hidden">sidebar</SheetDescription>
        </SheetHeader>

        <section className="flex flex-col gap-4">
          {links.map((link) => (
            <SheetClose key={link.url} asChild>
              <Link
                className={cn(
                  pathname === link.url
                    ? "bg-indigo-1 text-secondary"
                    : "text-primary",
                  " flex items-center gap-4 px-4 py-3 rounded-full hover:bg-indigo-1 hover:text-secondary"
                )}
                to={link.url}
              >
                {link.icon}
                <span>{link.label}</span>
              </Link>
            </SheetClose>
          ))}
        </section>
      </SheetContent>
    </Sheet>
  );
};

export default Sidebar;
