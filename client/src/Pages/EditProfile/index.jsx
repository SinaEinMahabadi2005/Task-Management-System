import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

export default function EditProfile() {
  const main = JSON.parse(localStorage.getItem("user"));
  const [user, setUser] = useState();
  const navigate = useNavigate();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [profilePic, setProfilePic] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchUser = async () => {
      try {
        setIsLoading(true);
        const res = await fetch(`http://localhost:5000/api/users/${main._id}`, {
          method: "GET",
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          },
        });
        const data = await res.json();
        if (data.success) {
          setUser(data.data[0]);
          setName(data.data[0].name);
          setEmail(data.data[0].email);
        }
      } catch (error) {
        console.error("Error fetching user:", error.message);
      } finally {
        setIsLoading(false);
      }
    };
    
    fetchUser();
  }, [main._id]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const formData = new FormData();
      formData.append("name", name);
      formData.append("email", email);
      if (profilePic) {
        formData.append("file", profilePic);
      }
      
      const res = await fetch(`http://localhost:5000/api/users/${main._id}`, {
        method: "PATCH",
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
        body: formData,
      });
      
      const data = await res.json();
      if (data.success) {
        document.querySelector(".notif").textContent = "Edit Profile Successfully";
        document.querySelector(".notif").classList.add("active");
        setTimeout(() => {
          document.querySelector(".notif").classList.remove("active");
          navigate("/profile");
        }, 3000);
      }
    } catch (error) {
      document.querySelector(".notif").textContent = error.message;
      document.querySelector(".notif").classList.add("active");
      setTimeout(() => {
        document.querySelector(".notif").classList.remove("active");
      }, 3000);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-black to-gray-900 p-4 md:p-8">
      <div className="max-w-2xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-orange-400 to-orange-600 mb-4">
            Edit Profile
          </h1>
          <p className="text-gray-300 text-lg max-w-2xl mx-auto">
            Update your personal information and profile picture
          </p>
        </div>

        <div className="bg-gradient-to-br from-gray-800/50 to-gray-900/30 backdrop-blur-xl rounded-3xl border border-orange-500/20 overflow-hidden shadow-2xl">
          {isLoading ? (
            <div className="flex justify-center items-center min-h-[300px]">
              <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-orange-500"></div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="p-8 space-y-8">
              {/* Name */}
              <div>
                <label className="block text-gray-300 mb-2 font-medium">Name</label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full px-5 py-4 bg-gray-700/50 border border-gray-600 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-orange-500/50 transition-all duration-300"
                  placeholder="Enter your name"
                  required
                />
              </div>

              {/* Email */}
              <div>
                <label className="block text-gray-300 mb-2 font-medium">Email</label>
                <input
                  type="text"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full px-5 py-4 bg-gray-700/50 border border-gray-600 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-orange-500/50 transition-all duration-300"
                  placeholder="Enter your email"
                  required
                />
              </div>

              {/* Profile Picture */}
              <div>
                <label className="block text-gray-300 mb-2 font-medium">Profile Picture</label>
                <div className="relative">
                  <div className="relative w-32 h-32 rounded-full overflow-hidden mb-4">
                    {user?.profilePic ? (
                      <img 
                        src={`${import.meta.env.VITE_FILE_URL}${user.profilePic}`} 
                        alt={user.name}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <div className="w-full h-full bg-gradient-to-br from-orange-500 to-orange-600 flex items-center justify-center">
                        <span className="text-white text-4xl font-bold">{user?.name?.charAt(0)}</span>
                      </div>
                    )}
                  </div>
                  
                  <label 
                    htmlFor="profilePic" 
                    className="cursor-pointer bg-gradient-to-r from-orange-500 to-orange-600 text-white px-6 py-3 rounded-xl font-medium hover:from-orange-600 hover:to-orange-700 transition-all duration-300 flex items-center justify-center"
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" viewBox="0 0 20 20" fill="currentColor">
                      <path fillRule="evenodd" d="M4 3a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V5a2 2 0 00-2-2H4zm12 12H4V5h8v4a1 1 0 01-1 1H5a1 1 0 01-1-1V5h8v4a1 1 0 011 1h2a1 1 0 011-1V5h1v8h-1a1 1 0 01-1-1V5H4v10h12v-4a1 1 0 011-1h2a1 1 0 011 1v4h1V5h-1v8h-1a1 1 0 01-1-1V5H4v10h12z" clipRule="evenodd" />
                    </svg>
                    Change Image
                  </label>
                  <input
                    id="profilePic"
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={(e) => setProfilePic(e.target.files[0])}
                  />
                </div>
              </div>

              <button
                type="submit"
                className="w-full bg-gradient-to-r from-orange-500 to-orange-600 text-white font-bold py-4 px-6 rounded-xl transition-all duration-300 transform hover:scale-102 hover:shadow-orange-500/50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-orange-500"
              >
                Update Profile
              </button>
            </form>
          )}
        </div>

        <div className="fixed notif top-6 right-6 max-w-md w-full bg-gradient-to-r from-orange-500/30 to-orange-600/40 backdrop-blur-xl text-white rounded-xl shadow-2xl border border-orange-500/50 p-4 flex items-center justify-between animate-fade-in animate-duration-500 z-50 transition-opacity duration-300">
          <div className="flex  items-center space-x-3">
            <div className="bg-orange-500/50 rounded-full p-2">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-orange-300" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414L8.586 12l-1.293 1.293a1 1 0 001.414 1.414L10 13.414l1.293 1.293a1 1 0 001.414-1.414L11.414 12l1.293-1.293z" clipRule="evenodd" />
              </svg>
            </div>
            <div >
              <span className="font-bold bg-clip-text text-transparent bg-gradient-to-r from-orange-300 to-orange-500 text-lg">
                Success!
              </span>
              <span className="text-orange-200 text-sm block mt-0.5">Edit Profile Successfully</span>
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