import axios from "axios";
import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
function Users() {
  const [users, setUsers] = useState([]);

  const nevigate = useNavigate();

  const getAllUser = async () => {
    const APIURl = "http://localhost:8080/getAll";
    const response = await axios.get(APIURl);
    setUsers(response.data);
  };

  useEffect(() => {
    getAllUser();
  }, []);

  const deleteUser = async (id) => {
    const api_url = `http://localhost:8080/delete?id=${id}`;
    await axios.delete(api_url);

    const updated = users.filter((user) => user.id !== id);
    setUsers(updated);
  };

  const showUser = (id) => {
    // pass this id throw url whis is mapped in Routes
    nevigate(`/profile/${id}`);

  };

  return (
    <>
      <div className="min-h-screen flex flex-col bg-gradient-to-br from-blue-500 via-purple-500 to-pink-500">
        <nav className="flex items-center justify-between px-6 py-4 bg-white/20 backdrop-blur-md shadow-md">
          <div className="text-2xl font-bold text-white tracking-wide drop-shadow-lg">
            Employee Management
          </div>
          <div className="flex items-center space-x-6">
            <Link
              to="/users"
              className="text-white font-medium hover:bg-white/30 px-4 py-2 rounded-md transition-colors border border-white/30"
            >
              All Users
            </Link>
          </div>
          <div>
            <Link
              to="/login"
              className="text-white font-medium hover:bg-white/30 px-4 py-2 rounded-md transition-colors border border-white/30"
            >
              Logout
            </Link>
          </div>
        </nav>

        <div className="flex-1 flex flex-col items-center  py-2 px-2">
          <div className="w-full max-w-4xl bg-white rounded-xl shadow-lg p-6 mt-2">
            <h2 className="text-2xl font-bold text-gray-800 mb-4">All Users</h2>
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gray-100">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      ID
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Name
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Email
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Password
                    </th>
                    <th className="px-6 py-3 text-left font-extrabold text-xs  text-gray-500 uppercase tracking-wider">
                      Action
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {users.map((user, i) => (
                    <tr
                      key={i}
                      className={i % 2 === 0 ? "bg-gray-50" : "bg-white"}
                    >
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">
                        {user.id}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">
                        {user.name}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">
                        {user.email}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">
                        {user.password}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap flex justify-between spa text-sm text-gray-700">
                        <button
                          onClick={() => deleteUser(user.id)}
                          className="border-2 rounded p-2 bg-red-400 text-white"
                        >
                          Delete
                        </button>

                        <button
                          onClick={() => showUser(user.id)}
                          className="border-2 rounded p-2 bg-green-200"
                        >
                          Show
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default Users;
