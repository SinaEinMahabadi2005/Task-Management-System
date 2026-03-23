import React, { useEffect, useState } from "react";

export default function TasksManagement() {
  const user = JSON.parse(localStorage.getItem("user"));
  const id = user?._id;
  const [tasks, setTasks] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  const [update, setUpdate] = useState(false);
  const token = localStorage.getItem("token");
  useEffect(() => {
    const fetchTasks = async () => {
      try {
        setIsLoading(true);
        const res = await fetch(
          `http://localhost:5000/api/tasks?assignedTo=${id}`,
        );
        const data = await res.json();

        if (data.success) {
          setTasks(data.data);
        } else {
          setError(data.message || "Failed to load tasks");
        }
      } catch (error) {
        setError("Network error. Please check your connection.");
      } finally {
        setIsLoading(false);
      }
    };

    fetchTasks();
  }, [id, update]);
  const changeToInProgress = async (taskId) => {
    try {
      console.log("hi");
      const res = await fetch(`http://localhost:5000/api/tasks/${taskId}`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          status: "inProgress",
        }),
      });
      const data = await res.json();
      if (data.success) {
        document.querySelector(".notif").classList.add("active");
        setTimeout(() => {
          document.querySelector(".notif").classList.remove("active");
        }, 3000);
        setUpdate(!update);
      }
    } catch (error) {
      console.log(error);
    }
  };
  //
  const changeToComplete = async (taskId) => {
    try {
      console.log("hi");
      const res = await fetch(`http://localhost:5000/api/tasks/${taskId}`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          status: "completed",
        }),
      });
      const data = await res.json();
      if (data.success) {
        document.querySelector(".notif").classList.add("active");
        setTimeout(() => {
          document.querySelector(".notif").classList.remove("active");
        }, 3000);
        setUpdate(!update);
      }
    } catch (error) {
      console.log(error);
    }
  };
  const items = tasks.map((task) => (
    <div
      key={task._id}
      className="bg-gradient-to-br  from-black to-gray-900/30 backdrop-blur-xl rounded-2xl border border-orange-500/20 overflow-hidden shadow-lg hover:shadow-orange-500/30 transition-all duration-500 transform hover:scale-101"
    >
      <div className="p-6">
        <div className="flex justify-between items-start mb-4">
          <h3 className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-orange-400 to-orange-600">
            {task.title}
          </h3>
          <span
            className={`px-3 py-1 rounded-full text-xs font-medium ${
              task.status === "completed"
                ? "bg-green-500/20 text-green-300"
                : task.status === "in-progress"
                  ? "bg-yellow-500/20 text-yellow-300"
                  : "bg-gray-500/20 text-gray-300"
            }`}
          >
            {task.status}
          </span>
        </div>

        <p className="text-gray-300 mb-4 line-clamp-2">{task.description}</p>

        <div className="grid grid-cols-2 gap-4 mb-5">
          <div>
            <p className="text-orange-400 text-sm font-medium">Last Updated</p>
            <p className="text-gray-200 text-sm">
              {new Date(task.updatedAt).toLocaleDateString("en-US", {
                month: "short",
                day: "numeric",
                year: "numeric",
              })}
            </p>
          </div>
          <div>
            <p className="text-orange-400 text-sm font-medium">Due Date</p>
            <p className="text-gray-200 text-sm">
              {new Date(task.dueDate).toLocaleDateString("en-US", {
                month: "short",
                day: "numeric",
                year: "numeric",
              })}
            </p>
          </div>
        </div>

        <div className="flex items-center justify-between pt-4 border-t border-orange-500/20">
          <div className="flex items-center">
            {task.teamId.teamProfile ? (
              <>
                <img
                  src={`${import.meta.env.VITE_FILE_URL}${task?.teamId?.teamProfile}`}
                  alt=""
                  className="rounded-full h-[40px] w-[40px]"
                />
              </>
            ) : (
              <>
                <div className="w-10 h-10 rounded-full bg-orange-500/20 flex items-center justify-center mr-3">
                  <span className="text-orange-400 font-bold">
                    {task.teamId?.name?.charAt(0)}
                  </span>
                </div>
              </>
            )}
            <span className="text-gray-300  font-bold ml-3 text-xl">
              {task.teamId?.name || "Team"}
            </span>
          </div>

          <div className="flex space-x-2">
            <button
              disabled={task.status == "inProgress"}
              onClick={() => changeToInProgress(task._id)}
              className={`text-yellow-300 ${task.status == "inProgress" ? "opacity-30 cursor-not-allowed" : ""}  hover:text-yellow-500 cursor-pointer transition-colors font-medium text-sm px-3 py-1 rounded-md bg-orange-500/10`}
            >
              inProgress
            </button>
            <button
              onClick={() => changeToComplete(task._id)}
              disabled={task.status == "completed"}
              className={`text-green-400 ${task.status == "completed" ? "opacity-30 cursor-not-allowed" : ""}  hover:text-green-500 cursor-pointer transition-colors font-medium text-sm px-3 py-1 rounded-md bg-orange-500/10`}
            >
              completed
            </button>
          </div>
        </div>
      </div>
    </div>
  ));

  return (
    <div className="min-h-screen bg-gradient-to-br from-black to-black p-4 md:p-8">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-orange-400 to-orange-600 mb-4">
            Your Tasks
          </h1>
          <p className="text-gray-300 text-lg max-w-2xl mx-auto">
            Manage your tasks and track progress with our intuitive interface
          </p>
        </div>

        {isLoading ? (
          <div className="flex justify-center items-center min-h-[400px]">
            <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-orange-500"></div>
          </div>
        ) : error ? (
          <div className="text-center py-12 bg-gradient-to-br from-gray-800/50 to-gray-900/30 rounded-2xl border border-orange-500/20">
            <div className="text-red-500 text-6xl mb-4">⚠️</div>
            <h3 className="text-xl font-bold text-white mb-2">
              Error Loading Tasks
            </h3>
            <p className="text-gray-400 max-w-md mx-auto">{error}</p>
          </div>
        ) : tasks.length === 0 ? (
          <div className="text-center py-12 bg-gradient-to-br from-gray-800/50 to-gray-900/30 rounded-2xl border border-orange-500/20">
            <div className="text-orange-500 text-6xl mb-4">📋</div>
            <h3 className="text-xl font-bold text-white mb-2">
              No Tasks Found
            </h3>
            <p className="text-gray-400 max-w-md mx-auto">
              Create your first task to get started with your task management
              journey
            </p>
          </div>
        ) : (
          <div className="space-y-6">{items}</div>
        )}
      </div>
      <div className="fixed notif top-6 right-6 max-w-md w-full -translate-x-3 bg-gradient-to-r  from-orange-500/30 to-orange-600/40 backdrop-blur-xl text-white rounded-xl shadow-2xl border border-orange-500/50 p-4 flex items-center justify-between animate-fade-in animate-duration-500 z-50 transition-opacity duration-300">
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
              Status Updated!
            </span>
            <span className="text-orange-200 text-sm block mt-0.5">
              Change Status Successfully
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
    </div>
  );
}
