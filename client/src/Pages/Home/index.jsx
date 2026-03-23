import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Home() {
  const [activeTab, setActiveTab] = useState("tasks");
  const navigate = useNavigate();
  const id = JSON.parse(localStorage.getItem("user"))?._id;

  const [tasks, setTasks] = useState([]);
  const [task, setTask] = useState([]);
  const [team, setTeam] = useState([]);
  const [user, setUser] = useState([]);
  useEffect(() => {
    (async () => {
      const res = await fetch("http://localhost:5000/api/tasks");
      const data = await res.json();
      setTask(data);
      const resOne = await fetch("http://localhost:5000/api/teams", {
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      });
      const dataOne = await resOne.json();
     
      setTeam(dataOne.data);
      const resTwo = await fetch("http://localhost:5000/api/users");
      const dataTwo = await resTwo.json();
      setUser(dataTwo);
      const resThree = await fetch(
        `http://localhost:5000/api/tasks?assignedTo=${id}`,
      );
      const dataThree = await resThree.json();

      if (dataThree.success) {
        setTasks(dataThree.data);
        console.log(dataThree.data);
      }
    })();
  }, []);
  const stats = [
    { title: "Tasks", value: task?.count, icon: "📋", color: "orange-400" },
    { title: "Teams", value: team?.length ?team?.length:"0" , icon: "👥", color: "orange-500" },
    {
      title: "Active Users",
      value: user?.count,
      icon: "👤",
      color: "orange-600",
    },
  ];

  const features = [
    {
      title: "Task Management",
      description: "Create, assign, and track tasks with intuitive workflows",
      icon: "📋",
      color: "text-orange-400",
    },
    {
      title: "Team Collaboration",
      description: "Real-time communication and file sharing within teams",
      icon: "👥",
      color: "text-orange-500",
    },
    {
      title: "Advanced Analytics",
      description: "Track productivity and get actionable insights",
      icon: "📊",
      color: "text-orange-600",
    },
    {
      title: "Secure & Reliable",
      description: "Enterprise-grade security with 99.9% uptime",
      icon: "🔒",
      color: "text-orange-400",
    },
  ];
  return (
    <div className="min-h-screen bg-gradient-to-br from-black to-black p-4 md:p-8">
      <div className="max-w-7xl mx-auto">
        {/* Hero Section */}
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold  bg-clip-text text-transparent bg-gradient-to-r from-orange-400 to-orange-600 mb-4">
            Task Management System
          </h1>
          <p className="text-gray-300 text-lg max-w-3xl mx-auto mb-8">
            The most intuitive and powerful task management platform designed
            for teams that want to get things done faster, smarter, and
            together.
          </p>
          <div className="flex justify-center space-x-4">
            <button
              onClick={() => navigate("/teams-management")}
              className="bg-gradient-to-r cursor-pointer from-orange-500 to-orange-600 text-white px-6 py-3 rounded-xl font-bold hover:from-orange-600 hover:to-orange-700 transition-all duration-300 shadow-orange-500/30"
            >
              Get Started
            </button>
            <button className="bg-transparent border-2 border-orange-500 text-orange-400 px-6 py-3 rounded-xl font-bold hover:bg-orange-500/10 transition-all duration-300">
              Watch Demo
            </button>
          </div>
        </div>

        {/* Key Features */}
        <div className="mb-16">
          <h2 className="text-3xl font-bold text-center bg-clip-text text-transparent bg-gradient-to-r from-orange-400 to-orange-600 mb-8">
            Why Choose Our Platform?
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, index) => (
              <div
                key={index}
                className="bg-gradient-to-br from-black to-black backdrop-blur-sm p-6 rounded-2xl border border-orange-500/20 hover:border-orange-500/50 transition-all duration-500 transform hover:scale-103"
              >
                <div className={`text-4xl mb-4 ${feature.color}`}>
                  {feature.icon}
                </div>
                <h3 className="text-xl font-bold text-white mb-2">
                  {feature.title}
                </h3>
                <p className="text-gray-300">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
          {stats.map((stat, index) => (
            <div
              key={index}
              className="bg-gradient-to-br from-black to-black backdrop-blur-sm p-6 rounded-2xl border border-orange-500/20 hover:border-orange-500/50 transition-all duration-500 transform hover:scale-103"
            >
              <div className="flex items-center justify-between">
                <div className={`text-3xl ${stat.color}`}>{stat.icon}</div>
                <div className="text-3xl font-bold text-orange-400">
                  {stat.value}
                </div>
              </div>
              <h3 className="mt-4 text-xl font-semibold text-gray-200">
                {stat.title}
              </h3>
            </div>
          ))}
        </div>

        {/* Navigation Tabs */}
        <div className="flex justify-center mb-12">
          <div className="bg-black backdrop-blur-sm rounded-full p-1 border border-orange-500/20">
            {["tasks", "teams"].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-6 py-3 rounded-full transition-all duration-300 font-medium ${
                  activeTab === tab
                    ? "bg-gradient-to-r from-orange-500 to-orange-600 text-white shadow-orange-500/30"
                    : "text-gray-300 hover:text-white"
                }`}
              >
                {tab.charAt(0).toUpperCase() + tab.slice(1)}
              </button>
            ))}
          </div>
        </div>

        {/* Main Content */}
        <div className="bg-gradient-to-br from-black to-black backdrop-blur-sm rounded-3xl border border-orange-500/20 overflow-hidden shadow-2xl">
          {/* Tasks Section */}
          {activeTab === "tasks" && (
            <div className="p-6">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-2xl font-bold text-orange-400">
                  Active Tasks
                </h2>
                <button
                  onClick={() => navigate("/teams-management")}
                  className="bg-gradient-to-r cursor-pointer from-orange-500 to-orange-600 text-white px-4 py-2 rounded-lg font-medium hover:from-orange-600 hover:to-orange-700 transition-all duration-300"
                >
                  + New Task
                </button>
              </div>

              <div className="space-y-4">
                {tasks.map((task) => (
                  <div
                    key={task._id}
                    className="flex items-center justify-between p-4 bg-gray-700/30 rounded-xl border border-black hover:border-orange-500/50 transition-all duration-300"
                  >
                    <div>
                      <h3 className="font-bold text-white">{task.title}</h3>
                      <p className="text-gray-300 text-sm">
                        Due:{" "}
                        {new Date(task.dueDate).toLocaleDateString("en-US", {
                          month: "short",
                          day: "numeric",
                        })}
                      </p>
                    </div>
                    <div className="flex items-center space-x-3">
                      <span
                        className={`px-3 py-1 rounded-full text-xs font-medium ${
                          task.status === "completed"
                            ? "bg-green-500/20 text-orange-300"
                            : task.status === "inProgress"
                              ? "bg-orange-400/20 text-orange-300"
                              : "bg-orange-600/20 text-orange-300"
                        }`}
                      >
                        {task.status}
                      </span>
                      <button className="text-gray-400 hover:text-orange-400 transition-colors">
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          className="h-5 w-5"
                          viewBox="0 0 20 20"
                          fill="currentColor"
                        >
                          <path d="M10 12a2 2 0 100-4 2 2 0 000 4z" />
                          <path d="M3.455 2.555a2 2 0 012.829 0L10 8.182l4.715-5.657a2 2 0 012.829 0l1.415 1.415a2 2 0 010 2.829L11.818 10l5.657 4.715a2 2 0 010 2.829l-1.415 1.415a2 2 0 01-2.829 0L10 11.818l-4.715 5.657a2 2 0 01-2.829 0L1.036 12.829a2 2 0 010-2.829L3.455 2.555z" />
                        </svg>
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Teams Section */}
          {activeTab === "teams" && (
            <div className="p-6">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-2xl font-bold text-orange-400">
                  Your Teams
                </h2>
                <button   onClick={() => navigate("/teams-management")} className="bg-gradient-to-r cursor-pointer from-orange-500 to-orange-600 text-white px-4 py-2 rounded-lg font-medium hover:from-orange-600 hover:to-orange-700 transition-all duration-300">
                  + New Team
                </button>
              </div>

              <div className="space-y-4">
                {/*  */}
               {team?.map((item)=>(
                 <div className="flex items-center p-4 bg-gray-700/30 rounded-xl border border-gray-600 hover:border-orange-500/50 transition-all duration-300">
                 <img src={`${import.meta.env.VITE_FILE_URL}${item?.teamProfile}`} className="rounded-full h-[80px] w-[80px] p-3 mr-4" alt="" />
                  <div>
                    <h3 className="font-bold text-white">{item?.name}</h3>
                    <p className="text-gray-300 text-sm">5 members • Active</p>
                  </div>
                  <div className="ml-auto flex items-center space-x-2">
                    <span className="bg-orange-500/20 text-orange-300 px-2 py-1 rounded text-xs">
                      Active
                    </span>
                    <button className="text-gray-400 hover:text-orange-400 transition-colors">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        className="h-5 w-5"
                        viewBox="0 0 20 20"
                        fill="currentColor"
                      >
                        <path d="M10 12a2 2 0 100-4 2 2 0 000 4z" />
                        <path d="M3.455 2.555a2 2 0 012.829 0L10 8.182l4.715-5.657a2 2 0 012.829 0l1.415 1.415a2 2 0 010 2.829L11.818 10l5.657 4.715a2 2 0 010 2.829l-1.415 1.415a2 2 0 01-2.829 0L10 11.818l-4.715 5.657a2 2 0 01-2.829 0L1.036 12.829a2 2 0 010-2.829L3.455 2.555z" />
                      </svg>
                    </button>
                  </div>
                </div>
               ))}
                {/*  */}
              </div>
            </div>
          )}

          
   
        </div>
      </div>
    </div>
  );
}
