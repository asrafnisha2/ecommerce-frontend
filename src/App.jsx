import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";

import Login from "./pages/Login";
import Register from "./pages/Register";
import ProtectedRoute from "./components/ProtectedRoute";
import Products from "./pages/Products";
import ProductDetail from "./pages/ProductDetail";
import Cart from "./pages/Cart";
import Orders from "./pages/Orders";
import Profile from "./pages/Profile";
import Contact from "./pages/Contact";
import Navbar from "./components/Navbar";

function Dashboard() {
  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold">
        Protected Dashboard
      </h2>

      <p className="mt-2 text-gray-600">
        Only logged-in users can see this page.
      </p>
    </div>
  );
}

function Home() {
  return (
    <div className="min-h-[calc(100vh-64px)] bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 py-16 text-center">

        <h1 className="text-4xl md:text-6xl font-bold text-gray-900">
          Welcome to E-Shop
        </h1>

        <p className="mt-4 text-lg text-gray-600">
          Discover amazing products at great prices.
        </p>

        <div className="mt-8">
          <a
            href="/products"
            className="inline-block bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-700"
          >
            Shop Now
          </a>
        </div>

      </div>
    </div>
  );
}

function App() {
  return (
    <BrowserRouter>

      {/* Navbar */}
      <Navbar />

      <Routes>

        {/* Home */}
        <Route
          path="/"
          element={<Home />}
        />

        {/* Authentication */}
        <Route
          path="/login"
          element={<Login />}
        />

        <Route
          path="/register"
          element={<Register />}
        />

        {/* Products */}
        <Route
          path="/products"
          element={<Products />}
        />

        <Route
          path="/products/:id"
          element={<ProductDetail />}
        />

        {/* Cart */}
        <Route
          path="/cart"
          element={<Cart />}
        />

        {/* Orders */}
        <Route
          element={<ProtectedRoute />}
        >
          <Route
            path="/orders"
            element={<Orders />}
          />
        </Route>

        {/* Profile */}
        <Route
          element={<ProtectedRoute />}
        >
          <Route
            path="/profile"
            element={<Profile />}
          />
        </Route>

        {/* Dashboard */}
        <Route
          element={<ProtectedRoute />}
        >
          <Route
            path="/dashboard"
            element={<Dashboard />}
          />
        </Route>

        {/* Contact */}
        <Route
          path="/contact"
          element={<Contact />}
        />

        {/* Invalid URL */}
        <Route
          path="*"
          element={
            <Navigate
              to="/"
              replace
            />
          }
        />

      </Routes>

    </BrowserRouter>
  );
}

export default App;