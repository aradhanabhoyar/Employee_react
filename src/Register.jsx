import axios from "axios";
import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";

function Register() {
  const [user, setUser] = useState({
    name: "",
    email: "",
    password: "",
  });

  const navigate = useNavigate();

  const inputHandler = (e) => {
    const { name, value } = e.target;
    setUser((old) => ({ ...old, [name]: value }));
  };

  const register = async (e) => {
    e.preventDefault();

    try {
      const response = await axios.post("http://localhost:8080/register", user);
      console.log(response.data);

      if (response.data.id > 0) {
        alert("Registered Successfully!");
        navigate("/login");
      } else {
        alert("Registration Failed!");
      }
    } catch (error) {
      console.error(error);
      alert("Something went wrong!");
    }
  };

  return (
    <>
      {/* Navbar */}
      <nav className="flex items-center justify-between px-8 py-4 bg-gradient-to-r from-blue-600 to-purple-600 shadow-lg">
        <div className="text-2xl font-bold text-black tracking-wide">
          Employee Management
        </div>
        <div className="space-x-4">
          <Link
            to="/login"
            className="px-4 py-2 rounded-md text-black font-medium border border-white/40 hover:bg-white/20 transition-colors"
          >
            Login
          </Link>
          <Link
            to="/register"
            className="px-4 py-2 rounded-md text-black font-medium border border-white/40 hover:bg-white/20 transition-colors"
          >
            Register
          </Link>
        </div>
      </nav>

      {/* Register Form */}
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-500 via-purple-500 to-pink-500 py-12 px-4">
        <div className="w-full max-w-md bg-white/80 rounded-xl shadow-lg p-8 backdrop-blur-md">
          <h2 className="text-3xl font-bold text-center text-purple-700 mb-6">
            Register
          </h2>
          <form onSubmit={register}>
            {/* Full Name */}
            <div className="mb-4">
              <label className="block text-gray-700 font-semibold mb-2">
                Full Name
              </label>
              <input
                className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-purple-400"
                type="text"
                id="name"
                placeholder="Enter your full name"
                name="name"
                value={user.name}
                onChange={inputHandler}
                required
              />
            </div>

            {/* Email */}
            <div className="mb-4">
              <label className="block text-gray-700 font-semibold mb-2">
                Email
              </label>
              <input
                className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-purple-400"
                type="email"
                id="email"
                placeholder="Enter your email"
                name="email"
                value={user.email}
                onChange={inputHandler}
                required
              />
            </div>

            {/* Password */}
            <div className="mb-6">
              <label className="block text-gray-700 font-semibold mb-2">
                Password
              </label>
              <input
                className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-purple-400"
                type="password"
                id="password"
                placeholder="Enter your password"
                name="password"
                value={user.password}
                onChange={inputHandler}
                required
              />
            </div>

            <button
              type="submit"
              className="w-full bg-gradient-to-r from-purple-600 to-pink-600 text-white font-bold py-2 rounded-lg shadow hover:from-purple-700 hover:to-pink-700 transition-colors"
            >
              Register
            </button>
          </form>
        </div>
      </div>
    </>
  );
}

export default Register;

