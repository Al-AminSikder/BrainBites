import React, { useContext, useState } from "react";
import { AuthContext } from "../contexts/AuthContext";
import axios from "axios";
import toast from "react-hot-toast";

const MyProfile = () => {
  const { user, setUser } = useContext(AuthContext);

  // Form state
  const [form, setForm] = useState({
    name: user?.name || "",
    photo: user?.photo || "",
    password: "",
    confirmPassword: "",
  });
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false); // new state

  // Handle changes
  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  // Handle form submit
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (form.password && form.password !== form.confirmPassword) {
      toast.error("Passwords do not match!");
      return;
    }
    setLoading(true);
    try {
      const payload = {
        name: form.name,
        photo: form.photo,
      };
      if (form.password) {
        payload.password = form.password;
      }
      // Get JWT from localStorage and attach it to the Authorization header
      const token = localStorage.getItem("token");
      const { data } = await axios.put(
        "https://brainbites-server.vercel.app/api/auth/profile",
        payload,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );
      setUser(data.user);
      localStorage.setItem("user", JSON.stringify(data.user));
      toast.success("Profile updated!");
      setForm((prev) => ({
        ...prev,
        password: "",
        confirmPassword: "",
      }));
      setSubmitted(true); // hide button after submit
    } catch (error) {
      toast.error(
        error?.response?.data?.message ||
          "Failed to update profile. Try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-lg mx-auto py-12">
      <h2 className="text-3xl font-bold mb-6 text-center bg-gradient-to-r from-indigo-500 via-fuchsia-500 to-indigo-700 bg-clip-text text-transparent">
        My Profile
      </h2>
      <form
        onSubmit={handleSubmit}
        className="bg-white dark:bg-gray-900 rounded-2xl shadow-xl p-8"
      >
        <div className="flex flex-col items-center mb-8">
          <img
            src={
              form.photo ||
              `https://ui-avatars.com/api/?name=${encodeURIComponent(
                form.name
              )}&background=random&color=fff`
            }
            alt="Profile"
            className="w-24 h-24 rounded-full shadow border-2 border-indigo-200"
          />
        </div>
        <div className="mb-6">
          <label className="block font-medium mb-2 text-gray-700 dark:text-gray-200">
            Name
          </label>
          <input
            type="text"
            name="name"
            value={form.name}
            onChange={handleChange}
            required
            className="w-full px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 focus:ring-indigo-500 focus:border-indigo-500"
            placeholder="Your name"
          />
        </div>
        <div className="mb-6">
          <label className="block font-medium mb-2 text-gray-700 dark:text-gray-200">
            Profile Image URL
          </label>
          <input
            type="text"
            name="photo"
            value={form.photo}
            onChange={handleChange}
            className="w-full px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 focus:ring-indigo-500 focus:border-indigo-500"
            placeholder="Profile image URL"
          />
        </div>
        <div className="mb-6">
          <label className="block font-medium mb-2 text-gray-700 dark:text-gray-200">
            New Password
          </label>
          <input
            type="password"
            name="password"
            value={form.password}
            onChange={handleChange}
            className="w-full px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 focus:ring-indigo-500 focus:border-indigo-500"
            placeholder="Enter new password"
          />
        </div>
        <div className="mb-10">
          <label className="block font-medium mb-2 text-gray-700 dark:text-gray-200">
            Confirm New Password
          </label>
          <input
            type="password"
            name="confirmPassword"
            value={form.confirmPassword}
            onChange={handleChange}
            className="w-full px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 focus:ring-indigo-500 focus:border-indigo-500"
            placeholder="Confirm new password"
          />
        </div>
        {!submitted && (
          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 rounded-lg font-bold text-white bg-gradient-to-r from-indigo-500 via-fuchsia-500 to-indigo-700 hover:from-indigo-600 hover:to-fuchsia-600 transition disabled:opacity-70"
          >
            {loading ? "Saving..." : "Update Profile"}
          </button>
        )}
      </form>
    </div>
  );
};

export default MyProfile;