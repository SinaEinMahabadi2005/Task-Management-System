import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Login({ changeCurrentPage }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const notificationEl = document.querySelector(".notif");
  const navigate = useNavigate();
  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setError("");

    try {
      const res = await fetch("http://localhost:5000/api/auth/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email,
          password,
        }),
      });

      const data = await res.json();

      if (data.success) {
        setEmail("");
        setPassword("");
        localStorage.setItem("token", data.token);
        localStorage.setItem("user", JSON.stringify(data.data));
        notificationEl.classList.add("active");
        setTimeout(() => {
          notificationEl.classList.remove("active");
        }, 3000);

        setTimeout(() => {
          navigate("/");
        }, 5000);
      } else {
        setError(data.message || "Invalid email or password");
      }
    } catch (err) {
      setError("Network error. Please check your connection.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-black to-black p-4">
      <div className="w-full max-w-md bg-gradient-to-b from-black to-black backdrop-blur-xl rounded-3xl shadow-2xl border border-orange-500/20 overflow-hidden">
        <div className="p-8 text-center">
          <h2 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-orange-400 to-orange-600 mb-2">
            Welcome Back
          </h2>
          <p className="text-gray-300 mb-6">
            Sign in to your task management account
          </p>

          {error && (
            <div className="mb-6 p-4 rounded-xl bg-red-500/10 border border-red-500/30 text-red-300 text-sm">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <input
                type="email"
                placeholder="Email Address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-5 py-4 bg-gray-700/50 border border-gray-600 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-orange-500/50 focus:border-transparent transition-all duration-300"
                required
              />
            </div>

            <div>
              <input
                type="password"
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-5 py-4 bg-gray-700/50 border border-gray-600 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-orange-500/50 focus:border-transparent transition-all duration-300"
                required
                minLength={6}
              />
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="w-full bg-gradient-to-r from-orange-500 to-orange-600 text-white font-bold py-4 px-6 rounded-xl transition-all duration-300 transform hover:scale-102 hover:shadow-orange-500/50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-orange-500 disabled:opacity-70 disabled:cursor-not-allowed"
            >
              {isLoading ? (
                <div className="flex items-center justify-center">
                  <div className="animate-spin rounded-full h-5 w-5 border-t-2 border-b-2 border-white mr-2"></div>
                  Signing in...
                </div>
              ) : (
                "Sign In"
              )}
            </button>
          </form>

          <div className="mt-6 text-center">
            <p className="text-gray-400 text-sm">
              Don't have an account?{" "}
              <button
                onClick={changeCurrentPage}
                className="text-orange-400 hover:text-orange-300 font-medium transition-colors duration-300"
              >
                Create Account
              </button>
            </p>
          </div>
        </div>
      </div>
      <div className="fixed notif top-6 right-6 max-w-md w-full bg-gradient-to-r from-orange-500/25 to-orange-600/30 backdrop-blur-xl text-white rounded-xl shadow-2xl border border-orange-500/40 p-4 flex items-center justify-between animate-fade-in animate-duration-500 z-50">
  <div className="flex items-center space-x-3">
    <div className="bg-orange-500/40 rounded-full p-2">
      <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-orange-300" viewBox="0 0 20 20" fill="currentColor">
        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414L8.586 12l-1.293 1.293a1 1 0 001.414 1.414L10 13.414l1.293 1.293a1 1 0 001.414-1.414L11.414 12l1.293-1.293z" clipRule="evenodd" />
      </svg>
    </div>
    <div>
      <span className="font-bold bg-clip-text text-transparent bg-gradient-to-r from-orange-300 to-orange-500 text-lg">
        Login Successfully
      </span>
      <span className="text-orange-200 text-sm block mt-0.5">Welcome back to your dashboard</span>
    </div>
  </div>
  <button 
    className="text-orange-300 hover:text-orange-200 transition-colors transform hover:rotate-90"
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
