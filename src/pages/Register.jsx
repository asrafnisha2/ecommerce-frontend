import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import axiosInstance from "../api/axiosInstance";

function Register() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
  });

  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setError("");
    setMessage("");

    if (!formData.name || !formData.email || !formData.password) {
      setError("Please fill in all fields");
      return;
    }

    if (formData.password.length < 6) {
      setError("Password must be at least 6 characters");
      return;
    }

    try {
      setLoading(true);

      const response = await axiosInstance.post(
        "/auth/register",
        formData
      );

      setMessage(
        response.data?.message ||
          "Registration successful! Please login."
      );

      setTimeout(() => {
        navigate("/login");
      }, 1500);

    } catch (error) {
      console.error("Register error:", error);

      setError(
        error.response?.data?.message ||
          "Registration failed. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-[calc(100vh-64px)] bg-[#f8f5f0] flex items-center justify-center px-4 py-10">

      <div className="w-full max-w-5xl bg-white rounded-3xl shadow-xl overflow-hidden grid grid-cols-1 md:grid-cols-2">

        <div className="hidden md:flex relative bg-[#1c1917] text-white p-12 flex-col justify-between min-h-[600px]">

          <div className="absolute -right-20 -top-20 w-72 h-72 rounded-full bg-[#c7a66b]/20 blur-3xl"></div>

          <div className="absolute -left-20 -bottom-20 w-72 h-72 rounded-full bg-[#d6b98c]/10 blur-3xl"></div>

          <div className="relative z-10">

            <p className="text-sm tracking-[0.35em] uppercase text-[#d6b98c]">
              E-Shop
            </p>

            <h1 className="text-4xl lg:text-5xl font-serif mt-7 leading-tight">
              Your style,
              <br />
              <span className="text-[#d6b98c]">
                your story.
              </span>
            </h1>

            <p className="mt-6 text-gray-300 leading-7 max-w-sm">
              Create your account and discover elegant
              collections designed to make every moment
              beautiful.
            </p>

          </div>

          <div className="relative z-10">

            <div className="w-20 h-px bg-[#d6b98c] mb-5"></div>

            <p className="text-sm text-gray-400 tracking-wider">
              ELEGANT • STYLISH • TIMELESS
            </p>

          </div>

        </div>

        <div className="p-8 sm:p-12 lg:p-14 flex items-center">

          <div className="w-full max-w-md mx-auto">

            <div className="mb-8">

              <p className="text-xs tracking-[0.3em] uppercase text-[#a8875b] font-semibold">
                Join Us
              </p>

              <h2 className="text-4xl font-serif text-gray-900 mt-3">
                Create Account
              </h2>

              <p className="text-gray-500 mt-3">
                Start your beautiful fashion journey with us.
              </p>

            </div>

            {error && (
              <div className="mb-5 bg-red-50 border border-red-200 text-red-600 px-4 py-3 rounded-xl text-sm">
                {error}
              </div>
            )}

            {message && (
              <div className="mb-5 bg-green-50 border border-green-200 text-green-700 px-4 py-3 rounded-xl text-sm">
                {message}
              </div>
            )}

            <form
              onSubmit={handleSubmit}
              className="space-y-5"
            >

              <div>

                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Full Name
                </label>

                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Enter your name"
                  className="w-full px-4 py-3.5 rounded-xl border border-gray-200 bg-gray-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#c7a66b] focus:border-transparent transition"
                />

              </div>

              <div>

                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Email Address
                </label>

                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="Enter your email"
                  className="w-full px-4 py-3.5 rounded-xl border border-gray-200 bg-gray-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#c7a66b] focus:border-transparent transition"
                />

              </div>

              <div>

                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Password
                </label>

                <input
                  type="password"
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  placeholder="Create a password"
                  className="w-full px-4 py-3.5 rounded-xl border border-gray-200 bg-gray-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#c7a66b] focus:border-transparent transition"
                />

                <p className="text-xs text-gray-400 mt-2">
                  Minimum 6 characters
                </p>

              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full bg-[#1c1917] text-white py-3.5 rounded-xl font-semibold tracking-wide hover:bg-[#332d29] transition disabled:opacity-60 disabled:cursor-not-allowed"
              >
                {loading
                  ? "Creating Account..."
                  : "Create Account"}
              </button>

            </form>

            <div className="flex items-center gap-4 my-7">

              <div className="flex-1 h-px bg-gray-200"></div>

              <span className="text-xs text-gray-400 uppercase tracking-wider">
                Already a member?
              </span>

              <div className="flex-1 h-px bg-gray-200"></div>

            </div>

            <Link
              to="/login"
              className="block text-center w-full border border-[#1c1917] text-[#1c1917] py-3.5 rounded-xl font-semibold hover:bg-[#1c1917] hover:text-white transition"
            >
              Sign In
            </Link>

          </div>

        </div>

      </div>

    </div>
  );
}

export default Register;