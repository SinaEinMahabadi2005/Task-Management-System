import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Profile() {
  const navigate=useNavigate()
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
  // Format dates for better display
  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-black to-black p-4 md:p-8">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-orange-400 to-orange-600 mb-4">
            Your Profile
          </h1>
          <p className="text-gray-300 text-lg max-w-2xl mx-auto">
            Manage your account settings and view your activity history
          </p>
        </div>

        <div className="bg-gradient-to-br from-black to-black backdrop-blur-xl rounded-3xl border border-orange-500/20 overflow-hidden shadow-2xl">
          {/* Profile Header */}
          <div className="p-8 text-center border-b border-orange-500/20">
            <div className="relative inline-block">
              {user?.profilePic ? (
                <img
                  src={`${import.meta.env.VITE_FILE_URL}${user.profilePic}`}
                  alt={user.name}
                  className="w-32 h-32 mx-auto rounded-full "
                />
              ) : (
                <div className="w-32 h-32 rounded-full mx-auto  bg-gradient-to-br from-orange-500 to-orange-600 flex items-center justify-center mb-6 border-4 border-gray-800 shadow-xl">
                  <span className="text-white text-4xl font-bold">
                    {user?.name?.charAt(0) || "U"}
                  </span>
                </div>
              )}
              <h2 className="text-3xl mx-auto font-bold bg-clip-text text-transparent bg-gradient-to-r from-orange-400 to-orange-600">
                {user?.name || "User"}
              </h2>
              <p className="text-gray-300 mt-2 mx-auto ">
                {user?.email || "user@example.com"}
              </p>
            </div>
          </div>

          {/* Profile Content */}
          <div className="p-8 space-y-6">
            {/* Role Section */}
            <div className="bg-black rounded-2xl p-5 border border-gray-600 hover:border-orange-500/50 transition-all duration-300">
              <div className="flex items-center justify-between">
                <div className="flex items-center">
                  <span className="text-2xl mr-3">👤</span>
                  <h3 className="text-xl font-bold text-orange-400">Role</h3>
                </div>
                <span
                  className={`px-4 py-2 rounded-full text-sm font-medium ${
                    user?.role === "admin"
                      ? "bg-orange-500/20 text-orange-300"
                      : "bg-gray-500/20 text-gray-300"
                  }`}
                >
                  {user?.role || "User"}
                </span>
              </div>
              <p className="mt-2 text-gray-300">
                {user?.role === "admin"
                  ? "Administrator with full system access"
                  : "Standard user with task management permissions"}
              </p>
            </div>

            {/* Account Details */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-black rounded-2xl p-5 border border-gray-600 hover:border-orange-500/50 transition-all duration-300">
                <div className="flex items-center mb-3">
                  <span className="text-2xl mr-3">📅</span>
                  <h3 className="text-xl font-bold text-orange-400">
                    Account Created
                  </h3>
                </div>
                <p className="text-gray-300 text-lg">
                  {user?.createdAt ? formatDate(user.createdAt) : "N/A"}
                </p>
              </div>

              <div className="bg-black rounded-2xl p-5 border border-gray-600 hover:border-orange-500/50 transition-all duration-300">
                <div className="flex items-center mb-3">
                  <span className="text-2xl mr-3">🔄</span>
                  <h3 className="text-xl font-bold text-orange-400">
                    Last Updated
                  </h3>
                </div>
                <p className="text-gray-300 text-lg">
                  {user?.updatedAt ? formatDate(user.updatedAt) : "N/A"}
                </p>
              </div>
            </div>

            {/* Activity Section */}
            <div className="bg-black rounded-2xl p-5 border border-gray-600 hover:border-orange-500/50 transition-all duration-300">
              <div className="flex items-center mb-3">
                <span className="text-2xl mr-3">📊</span>
                <h3 className="text-xl font-bold text-orange-400">
                  Recent Activity
                </h3>
              </div>
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-gray-300">Created 3 new tasks</span>
                  <span className="text-orange-400 text-sm">2 hours ago</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-300">Updated team settings</span>
                  <span className="text-orange-400 text-sm">Yesterday</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-300">
                    Viewed analytics dashboard
                  </span>
                  <span className="text-orange-400 text-sm">3 days ago</span>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex justify-center space-x-4 mt-8">
              <button onClick={()=>navigate("/profile-edit")} className="bg-gradient-to-r cursor-pointer from-orange-500 to-orange-600 text-white px-6 py-3 rounded-xl font-bold hover:from-orange-600 hover:to-orange-700 transition-all duration-300 shadow-orange-500/30">
                Edit Profile
              </button>
              <button onClick={()=>navigate("/change-password")} className="bg-transparent border-2 border-orange-500 text-orange-400 px-6 py-3 rounded-xl font-bold hover:bg-orange-500/10 transition-all duration-300">
                Change Password
              </button>
              <button onClick={()=>{localStorage.removeItem("token") ,localStorage.removeItem("user") , location.reload()}} className="bg-transparent border-2 border-red-500 text-red-400 cursor-pointer px-6 py-3 rounded-xl font-bold hover:bg-orange-500/10 transition-all duration-300">
                Log Out
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
