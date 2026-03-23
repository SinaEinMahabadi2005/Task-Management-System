import React from "react";
import Navbar from "../Components/Navbar";
import { Outlet } from "react-router-dom";
import Footer from "../Components/Footer";
import { Box } from "@mui/material";


export default function Layout() {
  return (
    <div className="flex flex-row justify-center items-center">
   
      <Navbar />
      <main className="w-[75%] mr-[25%]  "  >
        <Outlet />
      </main>
       <Footer/>
    </div>
  );
}
