import { Link, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";

function Navbar() {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const { isAuthenticated, user } = useSelector(
    (state) => state.auth
  );

  const handleLogout = () => {
    dispatch({ type: "auth/logout" });
    navigate("/login");
  };

  return (
    <nav className="bg-white shadow-md border-b">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">

          <Link
            to="/"
            className="text-2xl font-bold text-blue-600"
          >
            E-Shop
          </Link>

          <div className="flex items-center gap-4">

            <Link
              to="/products"
              className="text-gray-700 hover:text-blue-600"
            >
              Products
            </Link>

            {isAuthenticated && (
              <>
                <Link
                  to="/cart"
                  className="text-gray-700 hover:text-blue-600"
                >
                  Cart
                </Link>

                <Link
                  to="/orders"
                  className="text-gray-700 hover:text-blue-600"
                >
                  Orders
                </Link>

                <Link
                  to="/recommendations"
                  className="text-gray-700 hover:text-blue-600"
                >
                  Recommended
                </Link>

                <Link
                  to="/profile"
                  className="text-gray-700 hover:text-blue-600"
                >
                  Profile
                </Link>
              </>
            )}

            <Link
              to="/contact"
              className="text-gray-700 hover:text-blue-600"
            >
              Contact
            </Link>

            {isAuthenticated ? (
              <>
                <span className="text-sm text-gray-600">
                  Hi, {user?.name || "User"}
                </span>

                <button
                  onClick={handleLogout}
                  className="bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600"
                >
                  Logout
                </button>
              </>
            ) : (
              <>
                <Link
                  to="/login"
                  className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700"
                >
                  Login
                </Link>

                <Link
                  to="/register"
                  className="border border-blue-600 text-blue-600 px-4 py-2 rounded-lg hover:bg-blue-50"
                >
                  Register
                </Link>
              </>
            )}

          </div>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;