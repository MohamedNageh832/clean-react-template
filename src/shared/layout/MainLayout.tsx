import { Outlet } from "react-router-dom";
import Navbar from "./Navbar";
import Sidebar from "./Sidebar";

export const MainLayout = () => {
  return (
    <section className="flex flex-col pt-12 px-8 max-sm:pt-8 max-sm:px-5">
      <Navbar />
      <Sidebar />

      <main className="flex flex-col gap-8 py-8">
        <Outlet />
      </main>
    </section>
  );
};
