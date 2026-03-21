// import React, { useEffect, useState } from "react";
// import { useParams } from "react-router-dom";

// export default function TeamsManagementEdit() {
//   const [team, setTeam] = useState();
//   const  {id}  = useParams();
//   const token = localStorage.getItem("token");
//   useEffect(() => {
//     (async () => {
//       try {
//         const resOne = await fetch(`http://localhost:5000/api/teams/${id}`, {
//           method: "GET",
//           headers: {
//             Authorization: `Bearer ${token}`,
//           },
//         });
//         const dataOne = await resOne.json();
//         console.log(dataOne)
//         if (dataOne.success) {
//           setTeam(dataOne.data[0]);
//         }
//         //
//       } catch (error) {
//         console.log(error.message);
//       }
//     })();
//   }, []);
//   const [name, setName] = useState();
//   const [description, setDescription] = useState();
//   const [teamProfile, setTeamProfile] = useState();
//   const user = JSON.parse(localStorage.getItem("user"));
//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     try {
//       const formData = new FormData();
//       formData.append("name", name);
//       formData.append("description", description);
//       formData.append("createdBy", user._id);
//       formData.append("file", teamProfile);

//       const res = await fetch("http://localhost:5000/api/teams", {
//         method: "PATCH",
//         headers: {
//           Authorization: `Bearer ${localStorage.getItem("token")}`,
//         },
//         body: formData,
//       });

//       const data = await res.json();
//       if (data.success) {
//         document.querySelector(".notif").classList.add("active");
//         setTimeout(() => {
//           document.querySelector(".notif").classList.remove("active");
//         }, 3000);
//         setTimeout(() => {
//           navigate("/teams-management");
//         }, 5000);
//       }
//     } catch (error) {
//       console.error("Error creating team:", error.message);
//     }
//   };
//   return (
//     <div>
//       <form onSubmit={handleSubmit}>
//         <p>{team?.name}</p>
//         <input
//           type="text"
//           name=""
//           id=""
//           value={name}
//           placeholder={name}
//           onChange={(e) => setName(e.target.value)}
//         />
//         <p>{team?.description}</p>
//         <input
//           type="text"
//           name=""
//           id=""
//           value={description}
//           onChange={(e) => setDescription(e.target.value)}
//         />
//         <img src={`${import.meta.env.VITE_FILE_URL}${team?.teamProfile}`} alt={name} />
//          <input
//           type="file"
//           name=""
//           id=""
//           value={teamProfile}
//           onChange={(e) => setTeamProfile(e.target.value)}
//         />
//         <button type="submit">Apply Change</button>
//       </form>
//       <div className="notif">Update Team Successfully</div>
//       {/* first */}
//     </div>
//   );
// }
import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";

export default function TeamsManagementEdit() {
  const [team, setTeam] = useState(null);
  const { id } = useParams();
  const token = localStorage.getItem("token");
  const navigate = useNavigate();
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [teamProfile, setTeamProfile] = useState(null);
  const user = JSON.parse(localStorage.getItem("user"));
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchTeam = async () => {
      try {
        setIsLoading(true);
        const res = await fetch(`http://localhost:5000/api/teams/${id}`, {
          method: "GET",
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });
        const data = await res.json();
        if (data.success) {
          setTeam(data.data[0]);
          setName(data.data[0].name);
          setDescription(data.data[0].description);
        }
      } catch (error) {
        console.error("Error fetching team:", error.message);
      } finally {
        setIsLoading(false);
      }
    };
    
    fetchTeam();
  }, [id, token]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const formData = new FormData();
      formData.append("name", name);
      formData.append("description", description);
      formData.append("createdBy", user._id);
      if (teamProfile) {
        formData.append("file", teamProfile);
      }
      
      const res = await fetch(`http://localhost:5000/api/teams/${id}`, {
        method: "PATCH",
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
        body: formData,
      });
      
      const data = await res.json();
      if (data.success) {
        document.querySelector(".notif").classList.add("active");
        setTimeout(() => {
          document.querySelector(".notif").classList.remove("active");
        }, 3000);
        setTimeout(() => {
          navigate("/teams-management");
        }, 5000);
      }
    } catch (error) {
      console.error("Error updating team:", error.message);
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-black to-gray-900">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-orange-500"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-black to-black p-4 md:p-8">
      <div className="max-w-2xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-orange-400 to-orange-600 mb-4">
            Edit Team
          </h1>
          <p className="text-gray-300 text-lg max-w-xl mx-auto">
            Update your team's information and profile image
          </p>
        </div>

        <div className="bg-gradient-to-br from-black to-gray-900/30 backdrop-blur-xl rounded-3xl border border-orange-500/20 overflow-hidden shadow-2xl">
          <form onSubmit={handleSubmit} className="p-8 space-y-8">
            {/* Team Name */}
            <div>
              <label className="block text-gray-300 mb-2 font-medium">Team Name</label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full px-5 py-4 bg-gray-700/50 border border-gray-600 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-orange-500/50 transition-all duration-300"
                placeholder="Enter team name"
                required
              />
            </div>

            {/* Description */}
            <div>
              <label className="block text-gray-300 mb-2 font-medium">Description</label>
              <textarea
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                className="w-full px-5 py-4 bg-gray-700/50 border border-gray-600 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-orange-500/50 transition-all duration-300"
                placeholder="Describe your team's purpose"
                rows={3}
                required
              />
            </div>

            {/* Team Profile Image */}
            <div>
              <label className="block text-gray-300 mb-2 font-medium">Team Profile Image</label>
              <div className="relative">
                <div className="relative w-full h-48 rounded-xl overflow-hidden mb-4">
                  {team?.teamProfile ? (
                    <img 
                      src={`${import.meta.env.VITE_FILE_URL}${team.teamProfile}`} 
                      alt={team.name}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="w-full h-full bg-gradient-to-br from-gray-700 to-gray-800 flex items-center justify-center">
                      <span className="text-orange-500 text-4xl">+</span>
                    </div>
                  )}
                </div>
                
                <label 
                  htmlFor="teamProfile" 
                  className="cursor-pointer bg-gradient-to-r from-orange-500 to-orange-600 text-white px-6 py-3 rounded-xl font-medium hover:from-orange-600 hover:to-orange-700 transition-all duration-300 flex items-center justify-center"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M4 3a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V5a2 2 0 00-2-2H4zm12 12H4V5h8v4a1 1 0 01-1 1H5a1 1 0 01-1-1V5h8v4a1 1 0 011 1h2a1 1 0 011-1V5h1v8h-1a1 1 0 01-1-1V5H4v10h12v-4a1 1 0 011-1h2a1 1 0 011 1v4h1V5h-1v8h-1a1 1 0 01-1-1V5H4v10h12z" clipRule="evenodd" />
                  </svg>
                  Change Image
                </label>
                <input
                  id="teamProfile"
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={(e) => setTeamProfile(e.target.files[0])}
                />
              </div>
            </div>

            <button
              type="submit"
              className="w-full bg-gradient-to-r from-orange-500 to-orange-600 text-white font-bold py-4 px-6 rounded-xl transition-all duration-300 transform hover:scale-102 hover:shadow-orange-500/50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-orange-500"
            >
              Update Team
            </button>
          </form>
        </div>

        <div className="fixed notif top-6 right-6 max-w-md w-full bg-gradient-to-r from-orange-500/30 to-orange-600/40 backdrop-blur-xl text-white rounded-xl shadow-2xl border border-orange-500/50 p-4 flex items-center justify-between animate-fade-in animate-duration-500 z-50 transition-opacity duration-300">
          <div className="flex items-center space-x-3">
            <div className="bg-orange-500/50 rounded-full p-2">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-orange-300" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414L8.586 12l-1.293 1.293a1 1 0 001.414 1.414L10 13.414l1.293 1.293a1 1 0 001.414-1.414L11.414 12l1.293-1.293z" clipRule="evenodd" />
              </svg>
            </div>
            <div>
              <span className="font-bold bg-clip-text text-transparent bg-gradient-to-r from-orange-300 to-orange-500 text-lg">
                Team Updated!
              </span>
              <span className="text-orange-200 text-sm block mt-0.5">The team was successfully updated</span>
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