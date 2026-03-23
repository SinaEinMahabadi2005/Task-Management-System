import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

export default function TeamManagementAddMember() {
  const { id } = useParams();
  const [users, setUsers] = useState([]);
  const [allTasks, setAllTasks] = useState([]);
  const [apply, setApply] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setIsLoading(true);
        const [resUsers, resTasks] = await Promise.all([
          fetch("http://localhost:5000/api/users"),
          fetch(`http://localhost:5000/api/tasks?teamId=${id}`),
        ]);

        const [dataUsers, dataTasks] = await Promise.all([
          resUsers.json(),
          resTasks.json(),
        ]);

        if (dataUsers.success) setUsers(dataUsers.data);
        if (dataTasks.success) setAllTasks(dataTasks.data);
      } catch (error) {
        console.error("Error fetching data:", error.message);
      } finally {
        setIsLoading(false);
      }
    };

    fetchData();
  }, [id, apply]);

  const options = users.map((user) => (
    <option key={user._id} value={user._id}>
      {user.name}
    </option>
  ));

  const [selectedUser, setSelectedUser] = useState("");
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [dueDate, setDueDate] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const token = localStorage.getItem("token");

      // Add user to team
      const resOne = await fetch("http://localhost:5000/api/team-members", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          teamId: id,
          userId: selectedUser,
        }),
      });

      const dataOne = await resOne.json();
      console.log(dataOne)
      if (!dataOne.success)
        throw new Error(dataOne.message || "Failed to add member");

      // Create task
      const resTwo = await fetch("http://localhost:5000/api/tasks", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          title,
          description,
          dueDate,
          teamId: id,
          assignedTo: selectedUser,
        }),
      });

      const dataTwo = await resTwo.json();
      if (dataTwo.success) {
        setApply(!apply);
        // Reset form
        setSelectedUser("");
        setTitle("");
        setDescription("");
        setDueDate("");
        document.querySelector(".notif").classList.add("active");
        setTimeout(() => {
          document.querySelector(".notif").classList.remove("active");
        }, 3000);
      }
    } catch (error) {
      console.error("Error:", error.message);
      alert(`Error: ${error.message}`);
    }
  };
  const removeItem = async (removeId) => {
    try {
      const res = await fetch(`http://localhost:5000/api/tasks/${removeId}`, {
        method: "DELETE",
      });
      const data = await res.json();
      if (data.success) {
        document.querySelector(".notifDel").classList.add("active");
        setTimeout(() => {
          document.querySelector(".notifDel").classList.remove("active");
        }, 3000);
        setApply(!apply);
      }
    } catch (error) {
      console.log(error);
    }
  };
  //
  const items = allTasks.map((item) => (
    <div
      key={item._id}
      className="bg-gradient-to-br from-black to-black backdrop-blur-xl rounded-2xl border border-orange-500/20 overflow-hidden shadow-lg hover:shadow-orange-500/30 transition-all duration-500 transform hover:scale-101"
    >
      <div className="p-5">
        <div className="flex justify-between items-start mb-3">
          <h3 className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-orange-400 to-orange-600">
            {item.title}
          </h3>
          <button
            className="text-red-400 cursor-pointer hover:text-red-300 transition-colors font-medium text-sm px-3 py-1 rounded-md bg-red-500/10"
            onClick={() => removeItem(item._id)}
          >
            Delete
          </button>
        </div>

        <p className="text-gray-300 mb-2 line-clamp-2">{item.description}</p>

        <div className="grid grid-cols-2 gap-4 mt-4">
          <div>
            <p className="text-orange-400 text-sm font-medium">Due Date</p>
            <p className="text-gray-200">
              {new Date(item.dueDate).toLocaleDateString("en-US", {
                month: "short",
                day: "numeric",
                year: "numeric",
              })}
            </p>
          </div>
          <div>
            <p className="text-orange-400 text-sm font-medium">Status</p>
            <span
              className={`px-2 py-1 rounded-full text-xs font-medium ${
                item.status === "completed"
                  ? "bg-green-500/20 text-green-300"
                  : item.status === "in-progress"
                    ? "bg-yellow-500/20 text-yellow-300"
                    : "bg-gray-500/20 text-gray-300"
              }`}
            >
              {item.status}
            </span>
          </div>
        </div>

        <div className="mt-4 flex items-center">
          <div className="w-8 h-8 rounded-full bg-orange-500/20 flex items-center justify-center mr-2">
            <span className="text-orange-400 font-bold">
              {item.assignedTo?.name?.charAt(0)}
            </span>
          </div>
          <span className="text-gray-300 text-sm">
            {item.assignedTo?.name || "Unassigned"}
          </span>
        </div>
      </div>
    </div>
  ));

  return (
    <div className="min-h-screen bg-gradient-to-br from-black to-black p-4 md:p-8">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-orange-400 to-orange-600 mb-4">
            Add Member & Create Task
          </h1>
          <p className="text-gray-300 text-lg max-w-2xl mx-auto">
            Assign team members and create tasks for them in one simple step
          </p>
        </div>

        <div className="bg-gradient-to-br from-black to-black backdrop-blur-xl rounded-3xl border border-orange-500/20 overflow-hidden shadow-2xl">
          <form onSubmit={handleSubmit} className="p-8 space-y-8">
            <div>
              <label className="block text-gray-300 mb-2 font-medium">
                Select User
              </label>
              <select
                value={selectedUser}
                onChange={(e) => setSelectedUser(e.target.value)}
                className="w-full px-4 py-3 bg-gray-800/50 border border-gray-600 rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-orange-500/50 transition-all duration-300"
                required
              >
                <option value="" disabled>
                  Select a user
                </option>
                {options}
              </select>
            </div>

            <div>
              <label className="block text-gray-300 mb-2 font-medium">
                Task Title
              </label>
              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Enter task title"
                className="w-full px-4 py-3 bg-gray-800/50 border border-gray-600 rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-orange-500/50 transition-all duration-300"
                required
              />
            </div>

            <div>
              <label className="block text-gray-300 mb-2 font-medium">
                Description
              </label>
              <textarea
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Enter task description"
                rows={3}
                className="w-full px-4 py-3 bg-gray-800/50 border border-gray-600 rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-orange-500/50 transition-all duration-300"
                required
              />
            </div>

            <div>
              <label className="block text-gray-300 mb-2 font-medium">
                Due Date
              </label>
              <input
                type="date"
                value={dueDate}
                onChange={(e) => setDueDate(e.target.value)}
                className="w-full px-4 py-3 bg-gray-800/50 border border-gray-600 rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-orange-500/50 transition-all duration-300"
                required
              />
            </div>

            <button
              type="submit"
              className="w-full bg-gradient-to-r from-orange-500 to-orange-600 text-white font-bold py-4 px-6 rounded-xl transition-all duration-300 transform hover:scale-102 hover:shadow-orange-500/50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-orange-500"
            >
              Create Task & Add Member
            </button>
          </form>
        </div>

        <div className="mt-12">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-orange-400 to-orange-600">
              Current Tasks
            </h2>
            <span className="text-gray-400 text-sm">
              {allTasks.length} tasks in this team
            </span>
          </div>

          {isLoading ? (
            <div className="flex justify-center items-center min-h-[300px]">
              <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-orange-500"></div>
            </div>
          ) : allTasks.length === 0 ? (
            <div className="text-center py-12 bg-gradient-to-br from-black to-black rounded-2xl border border-orange-500/20">
              <div className="text-orange-500 text-6xl mb-4">📋</div>
              <h3 className="text-xl font-bold text-white mb-2">
                No tasks yet
              </h3>
              <p className="text-gray-400 max-w-md mx-auto">
                Create your first task to get started with this team
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {items}
            </div>
          )}
        </div>
      </div>
      <div className="fixed notif top-6 right-6 max-w-md w-full bg-gradient-to-r from-orange-500/30 to-orange-600/40 backdrop-blur-xl text-white rounded-xl shadow-2xl border border-orange-500/50 p-4 flex items-center justify-between animate-fade-in animate-duration-500 z-50 transition-opacity duration-300">
        <div className="flex items-center space-x-3">
          <div className="bg-orange-500/50 rounded-full p-2">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-5 w-5 text-orange-300"
              viewBox="0 0 20 20"
              fill="currentColor"
            >
              <path
                fillRule="evenodd"
                d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414L8.586 12l-1.293 1.293a1 1 0 001.414 1.414L10 13.414l1.293 1.293a1 1 0 001.414-1.414L11.414 12l1.293-1.293z"
                clipRule="evenodd"
              />
            </svg>
          </div>
          <div>
            <span className="font-bold bg-clip-text text-transparent bg-gradient-to-r from-orange-300 to-orange-500 text-lg">
              Success!
            </span>
            <span className="text-orange-200 text-sm block mt-0.5">
              Create Task & Add Member Successfully
            </span>
          </div>
        </div>
        <button
          className="text-orange-300 hover:text-orange-200 transition-colors transform hover:rotate-90 hover:scale-110"
          aria-label="Close notification"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-5 w-5"
            viewBox="0 0 20 20"
            fill="currentColor"
          >
            <path
              fillRule="evenodd"
              d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z"
              clipRule="evenodd"
            />
          </svg>
        </button>
      </div>
      <div className="fixed notifDel top-6 right-6 max-w-md w-full bg-gradient-to-r from-orange-500/30 to-orange-600/40 backdrop-blur-xl text-white rounded-xl shadow-2xl border border-orange-500/50 p-4 flex items-center justify-between animate-fade-in animate-duration-500 z-50 transition-opacity duration-300">
  <div className="flex items-center space-x-3">
    <div className="bg-orange-500/50 rounded-full p-2">
      <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-orange-300" viewBox="0 0 20 20" fill="currentColor">
        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414L8.586 12l-1.293 1.293a1 1 0 001.414 1.414L10 13.414l1.293 1.293a1 1 0 001.414-1.414L11.414 12l1.293-1.293z" clipRule="evenodd" />
      </svg>
    </div>
    <div>
      <span className="font-bold bg-clip-text text-transparent bg-gradient-to-r from-orange-300 to-orange-500 text-lg">
        Success!
      </span>
      <span className="text-orange-200 text-sm block mt-0.5">Deleted Task Successfully</span>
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
  );
}
