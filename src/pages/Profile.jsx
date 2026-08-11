import { useEffect, useState } from "react";
import axiosInstance from "../api/axiosInstance";

function Profile() {
  const [profile, setProfile] = useState(null);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");

  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const response = await axiosInstance.get("/profile");

        const user =
          response.data.user ||
          response.data.profile;

        setProfile(user);

        setName(user?.name || "");
        setEmail(user?.email || "");
      } catch (error) {
        console.error("Profile error:", error);

        setError(
          error.response?.data?.message ||
            "Failed to load profile"
        );
      } finally {
        setLoading(false);
      }
    };

    fetchProfile();
  }, []);

  const handleUpdate = async (e) => {
    e.preventDefault();

    try {
      setMessage("");
      setError("");

      const response = await axiosInstance.put(
        "/profile",
        {
          name,
        }
      );

      const updatedUser =
        response.data.user ||
        response.data.profile;

      setProfile(updatedUser);

      setName(updatedUser?.name || name);

      setMessage(
        response.data.message ||
          "Profile updated successfully"
      );
    } catch (error) {
      console.error(
        "Update profile error:",
        error
      );

      setError(
        error.response?.data?.message ||
          "Failed to update profile"
      );
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>

          <p className="mt-4 text-gray-600">
            Loading profile...
          </p>
        </div>
      </div>
    );
  }

  if (!profile && error) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4">
        <div className="bg-white rounded-xl shadow-sm border p-6 max-w-md w-full text-center">
          <p className="text-red-600">
            {error}
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">

      <div className="bg-white border-b">
        <div className="max-w-5xl mx-auto px-4 py-8">

          <h1 className="text-3xl md:text-4xl font-bold text-gray-900">
            My Profile
          </h1>

          <p className="mt-2 text-gray-600">
            Manage your account information
          </p>

        </div>
      </div>

      <div className="max-w-5xl mx-auto px-4 py-10">

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

          <div className="bg-white rounded-xl shadow-sm border p-6">

            <div className="flex flex-col items-center text-center">

              <div className="w-24 h-24 rounded-full bg-blue-100 flex items-center justify-center">

                <span className="text-3xl font-bold text-blue-600">
                  {name
                    ? name.charAt(0).toUpperCase()
                    : "U"}
                </span>

              </div>

              <h2 className="text-xl font-bold text-gray-900 mt-4">
                {name || "User"}
              </h2>

              <p className="text-gray-500 text-sm mt-1">
                {email}
              </p>

              <div className="mt-4 px-4 py-1 rounded-full bg-green-100 text-green-700 text-sm font-medium">
                Active Account
              </div>

            </div>

          </div>

          <div className="md:col-span-2 bg-white rounded-xl shadow-sm border p-6">

            <h2 className="text-xl font-semibold text-gray-900 mb-6">
              Account Information
            </h2>

            {message && (
              <div className="bg-green-50 border border-green-200 text-green-700 rounded-lg p-3 mb-5">
                {message}
              </div>
            )}

            {error && (
              <div className="bg-red-50 border border-red-200 text-red-600 rounded-lg p-3 mb-5">
                {error}
              </div>
            )}

            <form onSubmit={handleUpdate}>

              <div className="mb-5">

                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Full Name
                </label>

                <input
                  type="text"
                  value={name}
                  onChange={(e) =>
                    setName(e.target.value)
                  }
                  className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  placeholder="Enter your name"
                />

              </div>

              <div className="mb-6">

                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Email Address
                </label>

                <input
                  type="email"
                  value={email}
                  disabled
                  className="w-full border border-gray-200 bg-gray-100 text-gray-500 rounded-lg px-4 py-3 cursor-not-allowed"
                />

                <p className="text-xs text-gray-500 mt-2">
                  Email address cannot be changed.
                </p>

              </div>

              <button
                type="submit"
                className="w-full sm:w-auto bg-blue-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-blue-700 transition"
              >
                Update Profile
              </button>

            </form>

          </div>

        </div>

      </div>

    </div>
  );
}

export default Profile;