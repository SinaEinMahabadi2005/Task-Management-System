import { Link } from "react-router-dom"

export default function Navbar() {
  return (
    <div className="fixed right-0 top-0 h-full bg-black/70 backdrop-blur-sm flex flex-col items-end justify-center space-y-6 p-6 shadow-2xl z-50 transition-all duration-500">
      <Link 
        to="/auth" 
        className="text-white hover:bg-gradient-to-r hover:from-orange-500 hover:to-orange-600 hover:text-black transition-all duration-300 transform hover:scale-105 px-8 py-4 rounded-xl font-medium text-lg w-full max-w-[220px] text-right shadow-lg shadow-orange-500/20"
      >
        Auth
      </Link>
      <Link 
        to="/" 
        className="text-white hover:bg-gradient-to-r hover:from-orange-500 hover:to-orange-600 hover:text-black transition-all duration-300 transform hover:scale-105 px-8 py-4 rounded-xl font-medium text-lg w-full max-w-[220px] text-right shadow-lg shadow-orange-500/20"
      >
        Home
      </Link>
      <Link 
        to="/profile" 
        className="text-white hover:bg-gradient-to-r hover:from-orange-500 hover:to-orange-600 hover:text-black transition-all duration-300 transform hover:scale-105 px-8 py-4 rounded-xl font-medium text-lg w-full max-w-[220px] text-right shadow-lg shadow-orange-500/20"
      >
        Profile
      </Link>
      <Link 
        to="/tasks-management" 
        className="text-white hover:bg-gradient-to-r hover:from-orange-500 hover:to-orange-600 hover:text-black transition-all duration-300 transform hover:scale-105 px-8 py-4 rounded-xl font-medium text-lg w-full max-w-[220px] text-right shadow-lg shadow-orange-500/20"
      >
        Tasks Management
      </Link>
      <Link 
        to="/teams-management" 
        className="text-white hover:bg-gradient-to-r hover:from-orange-500 hover:to-orange-600 hover:text-black transition-all duration-300 transform hover:scale-105 px-8 py-4 rounded-xl font-medium text-lg w-full max-w-[220px] text-right shadow-lg shadow-orange-500/20"
      >
        Teams Management
      </Link>
      <Link 
        to="/auth" 
        className="text-white hover:bg-gradient-to-r hover:from-orange-500 hover:to-orange-600 hover:text-black transition-all duration-300 transform hover:scale-105 px-8 py-4 rounded-xl font-medium text-lg w-full max-w-[220px] text-right shadow-lg shadow-orange-500/20"
      >
        Auth
      </Link>
    </div>
  )
}