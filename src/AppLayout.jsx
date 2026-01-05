import { Outlet } from "react-router-dom";
import NavBar from "./ui/NavBar";
import Footer from "./ui/Footer";

function AppLayout() {
  return (
    <div className="min-h-dvh flex flex-col justify-between">
      <NavBar />

      <main className="">
        <Outlet />
      </main>

      <Footer />
    </div>
  );
}

export default AppLayout;
