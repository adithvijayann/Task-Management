import { useState, useContext } from "react";
import API from "../api";
import { AuthContext } from "../context/AuthContext";
import { toast } from "react-toastify";
import GoogleAuthButton from "../components/GoogleAuthButton";

export default function Register() {
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const { login } = useContext(AuthContext);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const { data } = await API.post("/auth/register", form);
      login(data);
      toast.success("Registration successful!");
      window.location = "/dashboard";
    } catch (err) {
      toast.error(err.response?.data?.message || "Registration failed");
    }
  };

  const handleGoogleSuccess = (data) => {
    login(data);
    toast.success("Registration successful!");
    window.location = "/dashboard";
  };

  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-50 px-4">
      <form
        className="bg-white p-6 shadow-lg rounded w-full max-w-sm"
        onSubmit={handleSubmit}
      >
        <h2 className="text-xl mb-4">Register</h2>
        <input
          type="text"
          placeholder="Name"
          className="border p-2 mb-2 w-full"
          onChange={(e) => setForm({ ...form, name: e.target.value })}
        />
        <input
          type="email"
          placeholder="Email"
          className="border p-2 mb-2 w-full"
          onChange={(e) => setForm({ ...form, email: e.target.value })}
        />
        <input
          type="password"
          placeholder="Password"
          className="border p-2 mb-2 w-full"
          onChange={(e) => setForm({ ...form, password: e.target.value })}
        />
        <button className="bg-green-500 text-white px-4 py-2 w-full">
          Register
        </button>

        <div className="flex items-center gap-3 text-gray-400 text-sm my-5">
          <div className="flex-1 h-px bg-gray-200" />
          <span>or</span>
          <div className="flex-1 h-px bg-gray-200" />
        </div>

        <GoogleAuthButton
          text="signup_with"
          onSuccess={handleGoogleSuccess}
          onError={(message) => toast.error(message)}
        />
      </form>
    </div>
  );
}
