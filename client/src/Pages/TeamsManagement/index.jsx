// import React, { useEffect, useState } from 'react'

// export default function TeamsManagement() {
//   const [teams,setTeams]=useState([])
//   const token=localStorage.getItem("token")
//   useEffect(()=>{
//     (async () => {
//       try {
//         const res=await fetch("http://localhost:5000/api/teams",{
//           method:"GET" ,
//           headers:{
//             "Content-Type": "application/json",
//             Authorization: `Bearer ${token}`,
//           } ,
//         })
//         const data=await res.json()
//         setTeams(data.data[0])
//         console.log(teams)
//       } catch (error) {
//         console.log(error)
//       }
//     })()
//   },[])
//   const items=teams?.map((item=>(
//     <div key={item._id}>
//       <img src={import.meta.env._VITE_FILE_URL+item.teamProfile} alt="" />
//       <p>{item.name}</p>
//       <p>{item.description}</p>
//       <p>
//         {item.createdBy.name}
//       </p>
//     </div>
//   )))
//   return (
//     <div>
//       <h1>Teams Management</h1>
//       <div>
//         {teams ? items:(<button>Create Team</button> )}
//       </div>
//     </div>
//   )
// }
import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';

export default function TeamsManagement() {
  const [teams, setTeams] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const token = localStorage.getItem("token");
  const navigate=useNavigate()
  useEffect(() => {
    const fetchTeams = async () => {
      try {
        setIsLoading(true);
        const res = await fetch("http://localhost:5000/api/teams", {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
        });
        const data = await res.json();
        setTeams(data.data || []);
      } catch (error) {
        console.error("Error fetching teams:", error);
      } finally {
        setIsLoading(false);
      }
    };
    
    fetchTeams();
  }, [token]);

  const items = teams.map((team) => (
   <div 
  key={team._id}
  className="bg-gradient-to-br from-black to-black backdrop-blur-xl rounded-2xl border border-orange-500/20 overflow-hidden shadow-lg hover:shadow-orange-500/30 transition-all duration-500 transform hover:scale-102"
>
  <div className="relative">
    <img 
      src={`${import.meta.env.VITE_FILE_URL}${team.teamProfile}`} 
      alt={team.name}
      className="w-full h-48 object-cover rounded-t-xl"
    />
    <div className="absolute top-4 right-4 bg-orange-500/80 text-white px-3 py-1 rounded-full text-sm font-bold shadow-md">
      {team.membersCount} Members
    </div>
  </div>
  
  <div className="p-5">
    <h3 className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-orange-400 to-orange-600 mb-2">
      {team.name}
    </h3>
    <p className="text-gray-300 mb-3 line-clamp-2">{team.description}</p>
    
    <div className="flex items-center justify-between">
      <div className="flex items-center">
        <div className="w-8 h-8 rounded-full bg-orange-500/20 flex items-center justify-center mr-2">
          <span className="text-orange-400 font-bold">{team.createdBy.name.charAt(0)}</span>
        </div>
        <span className="text-gray-300 text-sm">{team.createdBy.name}</span>
      </div>
      <div className="flex space-x-2">
        <button onClick={()=>navigate(`/team-details/${team._id}`)}  className="text-orange-400 cursor-pointer hover:text-orange-300 transition-colors font-medium text-sm px-3 py-1 rounded-md bg-orange-500/10">
          Details
        </button>
        <button onClick={()=>navigate(`/team-edit/${team._id}`)} className="text-orange-400 cursor-pointer hover:text-orange-300 transition-colors font-medium text-sm px-3 py-1 rounded-md bg-orange-500/10">
          Edit Team
        </button>
        <button onClick={()=>navigate(`/team-add/${team._id}`)} className="text-orange-400 cursor-pointer hover:text-orange-300 transition-colors font-medium text-sm px-3 py-1 rounded-md bg-orange-500/10">
          Add task
        </button>
      </div>
    </div>
  </div>
</div>
  ));

  return (
    <div className="min-h-screen bg-gradient-to-br from-black to-black p-4 md:p-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-orange-400 to-orange-600 mb-4">
            Teams Management
          </h1>
          <p className="text-gray-300 text-lg max-w-2xl mx-auto">
            Create, manage, and collaborate with your teams in one centralized platform
          </p>
        </div>

        <div className="mb-8 flex justify-center">
          <button onClick={()=>navigate("/team-create")} className="bg-gradient-to-r from-orange-500 to-orange-600 text-white px-8 py-4 rounded-2xl font-bold text-lg hover:from-orange-600 hover:to-orange-700 transition-all duration-300 shadow-orange-500/30 hover:shadow-orange-500/50 transform hover:scale-102">
            + Create New Team
          </button>
        </div>

        {isLoading ? (
          <div className="flex justify-center items-center min-h-[400px]">
            <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-orange-500"></div>
          </div>
        ) : teams.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {items}
          </div>
        ) : (
          <div className="text-center min-h-[400px] flex flex-col items-center justify-center">
            <div className="text-orange-500 text-6xl mb-6">👥</div>
            <h2 className="text-2xl font-bold text-white mb-4">No Teams Found</h2>
            <p className="text-gray-400 mb-6 max-w-md">
              Create your first team to start collaborating with your colleagues and manage projects efficiently
            </p>
            <button onClick={()=>navigate("/team-create")} className="bg-gradient-to-r from-orange-500 to-orange-600 text-white px-8 py-4 rounded-2xl font-bold text-lg hover:from-orange-600 hover:to-orange-700 transition-all duration-300 shadow-orange-500/30">
              Create Your First Team
            </button>
          </div>
        )}
      </div>
    </div>
  );
}