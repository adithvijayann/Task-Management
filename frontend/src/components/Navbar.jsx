import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";
import { Link } from "react-router-dom";

export default function Navbar() {
  const { user, logout } = useContext(AuthContext);

  return (
    <header className="w-full py-4 px-6 bg-transparent flex items-center justify-between">
      {/* Logo and title */}
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-indigo-500 to-pink-500 flex items-center justify-center text-white font-bold shadow-lg">
          TM
        </div>
        <div>
          <Link to="/dashboard" className="text-gray-800 font-semibold text-lg">
            Task Manager
          </Link>
          <div className="text-gray-500 text-xs">Organize & deliver</div>
        </div>
      </div>

      {/* User info and login/logout */}
      <div className="flex items-center gap-4">
        {user ? (
          <>
           <div className="px-3 py-1 rounded-full bg-gradient-to-br from-indigo-500 to-pink-500 text-white font-semibold shadow-md">
        Welcome, {user.name}
      </div>
            <button
              onClick={logout}
              className="bg-gray-200 hover:bg-gray-300 text-gray-800 px-3 py-2 rounded-md transition"
            >
              Logout
            </button>
          </>
        ) : (
          <Link
            to="/"
            className="text-gray-800 px-3 py-2 rounded-md border border-gray-300"
          >
            Login
          </Link>
        )}
      </div>
    </header>
  );
}
