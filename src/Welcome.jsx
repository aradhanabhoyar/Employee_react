

import { Link } from "react-router-dom";

function Welcome() {
  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-br from-blue-500 via-purple-500 to-pink-500">
      {/* Navbar */}
      <nav className="flex items-center justify-between px-6 py-4 bg-white/20 backdrop-blur-md shadow-md">
        <div className="text-2xl font-bold text-white tracking-wide drop-shadow-lg">
          Employee Management
        </div>
        <div className="space-x-4">
          <Link
            to="/login"
            className="px-4 py-2 rounded-md text-white font-medium hover:bg-white/30 transition-colors border border-white/30"
          >
            Login
          </Link>
          <Link
            to="/register"
            className="px-4 py-2 rounded-md text-white font-medium hover:bg-white/30 transition-colors border border-white/30"
          >
            Register
          </Link>
        </div>
      </nav>

      {/* Main Content */}
      <main className="flex-1 flex flex-col items-center justify-center text-center px-4">
        <div className="bg-white/20 rounded-xl shadow-lg p-8 max-w-2xl mt-12 mb-8 backdrop-blur-md">
          <h1 className="text-4xl md:text-5xl font-extrabold text-white mb-4 drop-shadow-lg">
            Welcome to Employee Management System
          </h1>
          <p className="text-lg md:text-xl text-white/90 mb-6">
            Effortlessly manage your organization's employees, track their profiles, and streamline HR operations. Our platform offers a secure, user-friendly interface for both administrators and employees.
          </p>
          <div className="flex flex-col md:flex-row gap-4 justify-center mt-6">
            <Link
              to="/login"
              className="bg-white/90 text-blue-700 font-semibold px-6 py-3 rounded-lg shadow hover:bg-blue-100 transition-colors"
            >
              Get Started
            </Link>
            <Link
              to="/register"
              className="bg-gradient-to-r from-pink-400 to-purple-500 text-white font-semibold px-6 py-3 rounded-lg shadow hover:from-pink-500 hover:to-purple-600 transition-colors"
            >
              Register Now
            </Link>
          </div>
        </div>
      </main>
    </div>
  );
}

export default Welcome
