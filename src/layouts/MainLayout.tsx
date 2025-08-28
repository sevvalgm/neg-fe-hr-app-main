import { Outlet } from "react-router-dom";
import Header from "../components/Header";

export default function MainLayout() {
  return (
    <div className="min-h-screen flex flex-col bg-gray-100 w-full">
      <Header />
      <main className="flex-1 w-full px-6 pt-24 pb-10">
        <Outlet />
      </main>
    </div>
  );
}
