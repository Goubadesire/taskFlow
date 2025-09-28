import Header from "./header/Header";
import Sidebar from "./sidebar/Sidebar";
import { Outlet } from "react-router-dom";

export default function Layout() {
  return (
    <div className="flex">
      {/* Sidebar fixe */}
      <div className="w-64 h-screen fixed left-0 top-0 bg-base-200">
        <Sidebar />
      </div>

      {/* Colonne du contenu principal */}
      <div className="flex-1 ml-64 flex flex-col">
        {/* Header fixe */}
        <div className="w-[calc(100%-16rem)]  fixed top-0 left-64 z-50">
          <Header />
        </div>

        {/* Contenu principal */}
        <main className="mt-16 p-4 bg-base-100 flex-1 min-h-screen overflow-auto">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
