import React from "react";
import { useState } from "react";
import { useNavigate } from "react-router-dom";


export default function ChangePassword() {
  const [oldPassword, setOldPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const id = JSON.parse(localStorage.getItem("user"))._id;
  const navigate=useNavigate()
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch(
        "http://localhost:5000/api/users/change-password",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          },
          body: JSON.stringify({
            oldPassword,
            newPassword,
          }),
        },
      );
      
      const data = await res.json();
      
      if(!data.success){
         document.querySelector(".notify").textContent=data.message
           document.querySelector(".when").textContent="Failed"
       document.querySelector(".notif").classList.add("active");
        setTimeout(() => {
          document.querySelector(".notif").classList.remove("active");
          
        }, 3000);
      }
      if (data.success) {
         document.querySelector(".notify").textContent=data.message
           document.querySelector(".when").textContent="Success"
        document.querySelector(".notif").classList.add("active");
        setTimeout(() => {
          document.querySelector(".notif").classList.remove("active");
          navigate("/profile"); 
        }, 3000);
      }
    } catch (error) {
        document.querySelector(".notify").textContent=error.message
       document.querySelector(".notif").classList.add("active");
        setTimeout(() => {
          document.querySelector(".notif").classList.remove("active");
          
        }, 3000);
    }
  };

  return (
    <div className="change-password-container">
      <div className="card">
        <h2 className="card-title">Change Password</h2>
        <form onSubmit={handleSubmit} className="password-form">
          <div className="form-group">
            <label htmlFor="oldPassword">Current Password</label>
            <input
              type="text"
              id="oldPassword"
              value={oldPassword}
              onChange={(e) => setOldPassword(e.target.value)}
              placeholder="Enter your current password"
              required
            />
          </div>
          
          <div className="form-group">
            <label htmlFor="newPassword">New Password</label>
            <input
              type="text"
              id="newPassword"
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              placeholder="Create a new password"
              required
            />
          </div>
          
          <button type="submit" className="submit-btn">
            Update Password
          </button>
        </form>
        
        <div className="fixed notif top-6 right-6 max-w-md w-full bg-gradient-to-r from-orange-500/30 to-orange-600/40 backdrop-blur-xl text-white rounded-xl shadow-2xl border border-orange-500/50 p-4 flex items-center justify-between animate-fade-in animate-duration-500 z-50 transition-opacity duration-300">
          <div className="flex  items-center space-x-3">
            <div className="bg-orange-500/50 rounded-full p-2">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-orange-300" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414L8.586 12l-1.293 1.293a1 1 0 001.414 1.414L10 13.414l1.293 1.293a1 1 0 001.414-1.414L11.414 12l1.293-1.293z" clipRule="evenodd" />
              </svg>
            </div>
            <div >
              <span className="font-bold when bg-clip-text text-transparent bg-gradient-to-r from-orange-300 to-orange-500 text-lg">
                Success!
              </span>
              <span className="text-orange-200 notify text-sm block mt-0.5">Change Password Successfully</span>
            </div>
          </div>
          <button 
            className="text-orange-300 hover:text-orange-200 transition-colors transform hover:rotate-90 hover:scale-110"
            aria-label="Close notification"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd" />
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
}