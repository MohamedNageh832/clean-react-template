import { ThemeSwitcher, UserButton } from "@/shared/components/ui";
import { ROUTES } from "@/shared/constants";
import { Link, NavLink } from "react-router-dom";
import Logo from "./Logo";
import { useNavigationLinks } from "../hooks";

const Navbar = () => {
  const links = useNavigationLinks();

  return (
    <nav className="flex justify-between items-center w-full px-8 py-3 border border-hairline rounded-full max-sm:px-5">
      <section className="flex items-center gap-2">
        <Link to={ROUTES.home.ui.root}>
          <Logo className="fill-brand" />
        </Link>
      </section>

      <section className="flex gap-8 items-center">
        <section className="flex gap-5 text-sm max-sm:hidden">
          {links.map((link) => (
            <NavLink
              className={({ isActive }) =>
                (isActive ? "bg-brand text-brand-foreground" : "text-primary") +
                " px-4 py-2 rounded-full hover:bg-brand hover:text-brand-foreground"
              }
              key={link.url}
              to={link.url}
            >
              {link.label}
            </NavLink>
          ))}
        </section>

        <ThemeSwitcher />
        <UserButton />
      </section>
    </nav>
  );
};

export default Navbar;
