
import { Outlet } from "react-router-dom";
import Sidebar from "../components/layout/Sidebar";
import Header from "../components/layout/Header";

export default function MainLayout() {
  return (
    <div className="flex min-h-screen bg-slate-50">

      <Sidebar />

      <main className="min-w-0 flex-1">
        <Header />

        <div className="p-5 md:p-8">
          <Outlet />
        </div>
      </main>

    </div>
  );
}
