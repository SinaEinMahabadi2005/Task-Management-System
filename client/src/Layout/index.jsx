import Navbar from "../Components/Navbar";
import { Outlet } from "react-router-dom";
import Footer from "../Components/Footer";

export default function Layout() {
  return (
    <div className="flex flex-row justify-center items-center">
      <Footer />
      <Navbar />
      <main className="w-[75%] mr-[25%] ">
        <Outlet />
      </main>
    </div>
  );
}
