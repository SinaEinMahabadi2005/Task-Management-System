import React, { useState } from "react";
import Register from "./Register";
import Login from "./Login";

export default function Auth() {
  const [currentPage, setCurrentPage] = useState("register");
  const changeCurrentPage = () => {
    setCurrentPage(currentPage == "register" ? "login" : "register");
  };
  return (
    <div>
      {currentPage == "register" ? (
        <Register changeCurrentPage={changeCurrentPage} />
      ) : (
        <Login changeCurrentPage={changeCurrentPage} />
      )}
    </div>
  );
}
