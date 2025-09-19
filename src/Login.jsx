import axios from "axios";
import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";

function Login() {
  const [credientials, setCredientials] = useState({
    email: "",
    password: "",
  });

  const nevigate = useNavigate();

  const inputHandler = (e) => {
    const { name, value } = e.target;
    setCredientials((old) => ({ ...old, [name]: value }));
  };

  const login = async (e) => {
    e.preventDefault();

    try {
      const response = await axios.post("http://localhost:8080/login", {
        email: credientials.email,
        password: credientials.password,
      });
      console.log(response.data);

      if (response.data.id > 0) {
        nevigate("/dashboard");
      } else {
        alert("Invalid Credentials");
        nevigate("/login");
      }
    } catch (error) {
      console.error(error);
      alert("failed");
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

      {/* Login Form */}
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-500 via-purple-500 to-pink-500 py-12 px-4">
        <div className="w-full max-w-md bg-white/80 rounded-xl shadow-lg p-8 backdrop-blur-md">
          <h2 className="text-3xl font-bold text-center text-blue-700 mb-6">
            Login
          </h2>
          <form onSubmit={login}>
            <div className="mb-4">
              <label className="block text-gray-700 font-semibold mb-2">
                Email
              </label>
              <input
                className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-400"
                type="email"
                id="email"
                placeholder="Enter your email"
                name="email"
                value={credientials.email}
                onChange={inputHandler}
                required
              />
            </div>
            <div className="mb-6">
              <label className="block text-gray-700 font-semibold mb-2">
                Password
              </label>
              <input
                className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-400"
                type="password"
                id="password"
                placeholder="Enter your password"
                name="password"
                value={credientials.password}
                onChange={inputHandler}
                required
              />
            </div>
            <button
              type="submit"
              className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white font-bold py-2 rounded-lg shadow hover:from-blue-700 hover:to-purple-700 transition-colors"
            >
              Login
            </button>
          </form>
        </div>
      </div>
    </>
  );
}

export default Login;
