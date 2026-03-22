import React, { useEffect, useState } from "react";

export default function Footer() {
  const main = JSON.parse(localStorage.getItem("user"));
  const [user, setUser] = useState();
  useEffect(() => {
    (async () => {
      try {
        const res = await fetch(`http://localhost:5000/api/users/${main._id}`, {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          },
        });
        const data = await res.json();
        if (data.success) {
          console.log(data);
          setUser(data.data[0]);
        }
      } catch (error) {
        console.log(error);
      }
    })();
  }, []);

  if (!user) {
    return null;
  }

  return (
    <div className="fixed top-0 left-0 right-0 bg-transparent  p-4 z-50   border-orange-500/20">
      <div className="container mx-auto flex justify-end items-center space-x-6">
        <div className="flex items-center space-x-4">
          <div className="relative">
            {user.profilePic ? (
              <img src={`${import.meta.env.VITE_FILE_URL}${user.profilePic}`} alt={user.name} className="w-10 h-10 rounded-full" />
            ) : (
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-orange-500 to-orange-600 flex items-center justify-center text-white font-bold text-lg shadow-lg">
                {user.name.charAt(0)}
              </div>
            )}
            <div className="absolute -bottom-1 -right-1 w-5 h-5 bg-green-500 rounded-full border-2 border-black shadow-md"></div>
          </div>

          <div className="text-right">
            <h3 className="text-white font-bold bg-clip-text text-transparent bg-gradient-to-r from-orange-400 to-orange-600 text-lg">
              {user.name}
            </h3>
            <p className="text-gray-300 text-sm">{user.email}</p>
            <p className="text-orange-400 text-sm font-medium">
              {user.role === "admin" ? "Administrator" : "User"}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
