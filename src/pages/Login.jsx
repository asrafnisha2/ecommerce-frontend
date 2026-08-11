import { useState } from "react";
import { useDispatch } from "react-redux";
import { useNavigate, Link } from "react-router-dom";
import axiosInstance from "../api/axiosInstance";
import { loginSuccess } from "../redux/slices/authSlice";

function Login() {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const [error, setError] = useState("");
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

    if (!formData.email || !formData.password) {
      setError("Please enter email and password");
      return;
    }

    try {
      setLoading(true);

      const response = await axiosInstance.post(
        "/auth/login",
        formData
      );

      const { token, user } = response.data;

      dispatch(
        loginSuccess({
          token,
          user,
        })
      );

      navigate("/");
    } catch (error) {
      console.error("Login error:", error);

      setError(
        error.response?.data?.message ||
          "Login failed. Please check your credentials."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-[calc(100vh-64px)] bg-[#f8f5f0] flex items-center justify-center px-4 py-10">
      <div className="w-full max-w-5xl bg-white rounded-3xl shadow-xl overflow-hidden grid grid-cols-1 md:grid-cols-2">

        <div className="hidden md:flex relative bg-[#1c1917] text-white p-12 flex-col justify-between min-h-[560px]">

          <div>
            <p className="text-sm tracking-[0.35em] uppercase text-[#d6b98c]">
              E-Shop
            </p>

            <h1 className="text-4xl lg:text-5xl font-serif mt-6 leading-tight">
              Style that speaks
              <br />
              <span className="text-[#d6b98c]">
                for itself.
              </span>
            </h1>

            <p className="mt-6 text-gray-300 leading-7 max-w-sm">
              Discover elegant styles, timeless collections,
              and fashion made for every beautiful moment.
            </p>
          </div>

          <div>
            <p className="text-sm text-gray-400">
              ELEGANT • STYLISH • TIMELESS
            </p>
          </div>
        </div>

        <div className="p-8 sm:p-12 lg:p-14 flex items-center">
          <div className="w-full max-w-md mx-auto">

            <div className="mb-8">
              <p className="text-xs tracking-[0.3em] uppercase text-[#a8875b] font-semibold">
                Welcome Back
              </p>

              <h2 className="text-4xl font-serif text-gray-900 mt-3">
                Sign In
              </h2>

              <p className="text-gray-500 mt-3">
                Login to continue your fashion journey.
              </p>
            </div>

            {error && (
              <div className="mb-5 bg-red-50 border border-red-200 text-red-600 px-4 py-3 rounded-xl text-sm">
                {error}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-5">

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
                  placeholder="Enter your password"
                  className="w-full px-4 py-3.5 rounded-xl border border-gray-200 bg-gray-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#c7a66b] focus:border-transparent transition"
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full bg-[#1c1917] text-white py-3.5 rounded-xl font-semibold tracking-wide hover:bg-[#332d29] transition disabled:opacity-60 disabled:cursor-not-allowed"
              >
                {loading ? "Signing In..." : "Sign In"}
              </button>

            </form>

            <div className="flex items-center gap-4 my-7">
              <div className="flex-1 h-px bg-gray-200"></div>
              <span className="text-xs text-gray-400 uppercase tracking-wider">
                New here?
              </span>
              <div className="flex-1 h-px bg-gray-200"></div>
            </div>

            <Link
              to="/register"
              className="block text-center w-full border border-[#1c1917] text-[#1c1917] py-3.5 rounded-xl font-semibold hover:bg-[#1c1917] hover:text-white transition"
            >
              Create an Account
            </Link>

          </div>
        </div>

      </div>
    </div>
  );
}

export default Login;