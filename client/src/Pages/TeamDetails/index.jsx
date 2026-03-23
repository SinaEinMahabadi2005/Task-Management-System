import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

export default function TeamDetails() {
  const { id } = useParams();
  const [members, setMembers] = useState([]);
  const [team, setTeam] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setIsLoading(true);
        const [resMembers, resTeam] = await Promise.all([
          fetch(`http://localhost:5000/api/team-members?teamId=${id}`),
          fetch(`http://localhost:5000/api/teams/${id}`, {
            headers: {
              "Content-Type": "application/json",
              Authorization: `Bearer ${localStorage.getItem("token")}`,
            },
          }),
        ]);

        const [dataMembers, dataTeam] = await Promise.all([
          resMembers.json(),
          resTeam.json(),
        ]);

        if (dataMembers.success) setMembers(dataMembers.data);
        if (dataTeam.success) setTeam(dataTeam.data[0]);
      } catch (err) {
        setError("Failed to load team details");
        console.error("Error loading team:", err);
      } finally {
        setIsLoading(false);
      }
    };

    fetchData();
  }, [id]);

  const items = members.map((member) => (
    <div
      key={member._id}
      className="bg-gradient-to-br from-black to-gray-900/30 backdrop-blur-xl rounded-2xl border border-orange-500/20 overflow-hidden shadow-lg hover:shadow-orange-500/30 transition-all duration-500 transform hover:scale-102"
    >
      <div className="p-5">
        <div className="relative w-20 h-20 mx-auto mb-4">
          <div className="absolute -top-3 -right-3 w-8 h-8 bg-orange-500/20 rounded-full flex items-center justify-center border-2 border-black shadow-md">
            <span className="text-orange-400 font-bold text-sm">
              {member.userId.name.charAt(0)}
            </span>
          </div>
          {member.userId.profilePic ? (
            <img src={`${import.meta.env.VITE_FILE_URL}${member.userId.profilePic}`} alt="" className="w-full h-full rounded-full" />
          ) : (
            <div className="w-full h-full rounded-full bg-gradient-to-br from-orange-500 to-orange-600 flex items-center justify-center">
              <span className="text-white text-2xl font-bold">
                {member.userId.name.charAt(0)}
              </span>
            </div>
          )}
        </div>

        <h3 className="text-xl font-bold text-center bg-clip-text text-transparent bg-gradient-to-r from-orange-400 to-orange-600 mb-1">
          {member.userId.name}
        </h3>

        <p className="text-gray-300 text-center mb-1">{member.role}</p>
        <p className="text-gray-400 text-center text-sm mb-3">
          {member.userId.email}
        </p>

        <div className="flex justify-center space-x-3">
          <button className="text-orange-400 hover:text-orange-300 transition-colors font-medium text-sm px-3 py-1 rounded-md bg-orange-500/10">
            View Profile
          </button>
          <button className="text-orange-400 hover:text-orange-300 transition-colors font-medium text-sm px-3 py-1 rounded-md bg-orange-500/10">
            Message
          </button>
        </div>
      </div>
    </div>
  ));

  return (
    <div className="min-h-screen bg-gradient-to-br from-black to-black p-4 md:p-8">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-orange-400 to-orange-600 mb-4">
            Team Details
          </h1>
          <p className="text-gray-300 text-lg max-w-3xl mx-auto">
            Explore your team's members and their roles in this collaborative
            workspace
          </p>
        </div>

        {isLoading ? (
          <div className="flex justify-center items-center min-h-[400px]">
            <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-orange-500"></div>
          </div>
        ) : error ? (
          <div className="text-center py-12 bg-gradient-to-br from-gray-black to-black rounded-2xl border border-orange-500/20">
            <div className="text-red-500 text-6xl mb-4">⚠️</div>
            <h3 className="text-xl font-bold text-white mb-2">
              Error Loading Team
            </h3>
            <p className="text-gray-400 max-w-md mx-auto">{error}</p>
          </div>
        ) : !team ? (
          <div className="text-center py-12 bg-gradient-to-br from-gray-800/50 to-gray-900/30 rounded-2xl border border-orange-500/20">
            <div className="text-orange-500 text-6xl mb-4">👥</div>
            <h3 className="text-xl font-bold text-white mb-2">
              Team Not Found
            </h3>
            <p className="text-gray-400 max-w-md mx-auto">
              The team you're looking for doesn't exist or you don't have
              permission to view it
            </p>
          </div>
        ) : (
          <div className="space-y-12">
            {/* Team Header */}
            <div className="bg-gradient-to-br from-black to-gray-900/30 backdrop-blur-xl rounded-3xl border border-orange-500/20 overflow-hidden shadow-2xl">
              <div className="relative">
                <img
                  src={`${import.meta.env.VITE_FILE_URL}${team.teamProfile}`}
                  alt={team.name}
                  className="w-full h-64 object-cover rounded-t-3xl"
                />
                <div className="absolute top-4 left-4 bg-orange-500/80 text-white px-4 py-2 rounded-full text-lg font-bold shadow-md">
                  {members?.length} Members
                </div>
              </div>

              <div className="p-8">
                <h2 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-orange-400 to-orange-600 mb-2">
                  {team.name}
                </h2>
                <p className="text-gray-300 mb-4 line-clamp-3">
                  {team.description}
                </p>

                <div className="flex items-center justify-between pt-4 border-t border-orange-500/20">
                  <div className="flex items-center">
                    <div className="w-10 h-10 rounded-full bg-orange-500/20 flex items-center justify-center mr-3">
                      <span className="text-orange-400 font-bold">
                        {team.createdBy.name.charAt(0)}
                      </span>
                    </div>
                    <span className="text-gray-300">{team.createdBy.name}</span>
                  </div>
                  <span className="text-orange-400 text-sm font-medium">
                    Created:{" "}
                    {new Date(team.createdAt).toLocaleDateString("en-US", {
                      month: "short",
                      day: "numeric",
                      year: "numeric",
                    })}
                  </span>
                </div>
              </div>
            </div>

            {/* Team Members */}
            <div>
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-orange-400 to-orange-600">
                  Team Members
                </h2>
                <span className="text-gray-400 text-sm">
                  {members.length} members in this team
                </span>
              </div>

              {members.length === 0 ? (
                <div className="text-center py-12 bg-gradient-to-br from-gray-800/50 to-gray-900/30 rounded-2xl border border-orange-500/20">
                  <div className="text-orange-500 text-6xl mb-4">👥</div>
                  <h3 className="text-xl font-bold text-white mb-2">
                    No Members Found
                  </h3>
                  <p className="text-gray-400 max-w-md mx-auto">
                    Add members to this team to start collaborating
                  </p>
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                  {items}
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
