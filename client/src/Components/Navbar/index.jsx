import { Link } from "react-router-dom"

export default function Navbar() {
  return (
    <div className="w-full md:w-[25%] h-[100vh] fixed right-0 top-0 bg-gradient-to-b from-black to-black backdrop-blur-xl flex flex-col items-end justify-center space-y-6 md:space-y-8 p-4 md:p-8 shadow-2xl z-50 transition-all duration-700">
      <h1 className="text-xl md:text-2xl lg:text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-orange-400 to-orange-600 mb-4 text-right tracking-wider">
        Task Management System
      </h1>
      
      <div className="w-full max-w-[200px] md:max-w-[240px]">
        <hr className="w-full border-orange-500/30 border-t-2 mb-6" />
      </div>

      <Link 
        to="/auth" 
        className="text-white hover:bg-gradient-to-r hover:from-orange-500 hover:to-orange-600 hover:text-black transition-all duration-500 transform hover:scale-105 hover:rotate-1.5 px-6 md:px-10 py-4 md:py-5 rounded-2xl font-bold text-base md:text-lg w-full text-right shadow-2xl shadow-orange-500/30 hover:shadow-orange-500/50 border border-orange-500/20"
      >
        Auth
      </Link>
      
      <Link 
        to="/" 
        className="text-white hover:bg-gradient-to-r hover:from-orange-500 hover:to-orange-600 hover:text-black transition-all duration-500 transform hover:scale-105 hover:rotate-1.5 px-6 md:px-10 py-4 md:py-5 rounded-2xl font-bold text-base md:text-lg w-full text-right shadow-2xl shadow-orange-500/30 hover:shadow-orange-500/50 border border-orange-500/20"
      >
        Home
      </Link>
      
      <Link 
        to="/profile" 
        className="text-white hover:bg-gradient-to-r hover:from-orange-500 hover:to-orange-600 hover:text-black transition-all duration-500 transform hover:scale-105 hover:rotate-1.5 px-6 md:px-10 py-4 md:py-5 rounded-2xl font-bold text-base md:text-lg w-full text-right shadow-2xl shadow-orange-500/30 hover:shadow-orange-500/50 border border-orange-500/20"
      >
        Profile
      </Link>
      
      <Link 
        to="/tasks-management" 
        className="text-white hover:bg-gradient-to-r hover:from-orange-500 hover:to-orange-600 hover:text-black transition-all duration-500 transform hover:scale-105 hover:rotate-1.5 px-6 md:px-10 py-4 md:py-5 rounded-2xl font-bold text-base md:text-lg w-full text-right shadow-2xl shadow-orange-500/30 hover:shadow-orange-500/50 border border-orange-500/20"
      >
        Tasks Management
      </Link>
      
      <Link 
        to="/teams-management" 
        className="text-white hover:bg-gradient-to-r hover:from-orange-500 hover:to-orange-600 hover:text-black transition-all duration-500 transform hover:scale-105 hover:rotate-1.5 px-6 md:px-10 py-4 md:py-5 rounded-2xl font-bold text-base md:text-lg w-full text-right shadow-2xl shadow-orange-500/30 hover:shadow-orange-500/50 border border-orange-500/20"
      >
        Teams Management
      </Link>
    </div>
  )
}