import { useState, useContext } from "react";
import API from "../api";
import { AuthContext } from "../context/AuthContext";
import { toast } from "react-toastify";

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

  return (
    <div className="flex justify-center items-center h-screen">
      <form className="bg-white p-6 shadow-lg rounded" onSubmit={handleSubmit}>
        <h2 className="text-xl mb-4">Register</h2>
        <input type="text" placeholder="Name" className="border p-2 mb-2 w-full"
          onChange={(e) => setForm({ ...form, name: e.target.value })} />
        <input type="email" placeholder="Email" className="border p-2 mb-2 w-full"
          onChange={(e) => setForm({ ...form, email: e.target.value })} />
        <input type="password" placeholder="Password" className="border p-2 mb-2 w-full"
          onChange={(e) => setForm({ ...form, password: e.target.value })} />
        <button className="bg-green-500 text-white px-4 py-2 w-full">Register</button>
      </form>
    </div>
  );
}
