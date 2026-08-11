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
import Checkout from "./pages/Checkout";
import Orders from "./pages/Orders";
import Profile from "./pages/Profile";
import Contact from "./pages/Contact";
import Recommendations from "./pages/Recommendations";
import Navbar from "./components/Navbar";

function Dashboard() {
  return (
    <div className="min-h-screen bg-[#f8f5f0] p-6">
      <div className="max-w-7xl mx-auto bg-white rounded-2xl shadow-sm border p-8">
        <h2 className="text-2xl font-bold text-gray-900">
          Protected Dashboard
        </h2>

        <p className="mt-2 text-gray-600">
          Only logged-in users can see this page.
        </p>
      </div>
    </div>
  );
}

function Home() {
  return (
    <div className="min-h-[calc(100vh-64px)] bg-[#f8f5f0]">

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12">

        <div className="relative overflow-hidden rounded-3xl bg-[#1c1917] min-h-[520px] flex items-center">

          <div className="absolute -right-20 -top-20 w-80 h-80 rounded-full bg-[#c7a66b]/20 blur-3xl"></div>

          <div className="absolute -left-20 -bottom-20 w-80 h-80 rounded-full bg-[#d6b98c]/10 blur-3xl"></div>

          <div className="relative z-10 grid grid-cols-1 md:grid-cols-2 w-full">

            <div className="px-7 py-14 sm:px-12 lg:px-16 text-white flex flex-col justify-center">

              <p className="text-xs sm:text-sm tracking-[0.35em] uppercase text-[#d6b98c] font-semibold">
                New Collection 2026
              </p>

              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-serif leading-tight mt-5">
                Elegance in
                <br />
                <span className="text-[#d6b98c]">
                  every detail.
                </span>
              </h1>

              <p className="mt-6 text-gray-300 text-base sm:text-lg leading-7 max-w-md">
                Discover timeless fashion designed for
                women who love elegance, comfort and style.
              </p>

              <div className="mt-8 flex flex-wrap gap-4">

                <a
                  href="/products"
                  className="inline-flex items-center justify-center bg-[#d6b98c] text-[#1c1917] px-7 py-3.5 rounded-xl font-semibold hover:bg-[#e5cea5] transition"
                >
                  Shop Collection
                </a>

                <a
                  href="/contact"
                  className="inline-flex items-center justify-center border border-white/30 text-white px-7 py-3.5 rounded-xl font-semibold hover:bg-white hover:text-[#1c1917] transition"
                >
                  Contact Us
                </a>

              </div>

            </div>

            <div className="hidden md:flex items-center justify-center p-8 lg:p-12">

              <div className="w-full max-w-md h-[400px] rounded-3xl border border-white/10 bg-white/5 backdrop-blur-sm flex items-center justify-center">

                <div className="text-center px-8">

                  <p className="text-[#d6b98c] text-7xl font-serif">
                    E
                  </p>

                  <div className="w-20 h-px bg-[#d6b98c] mx-auto my-5"></div>

                  <p className="text-white text-2xl tracking-[0.3em] uppercase">
                    E-Shop
                  </p>

                  <p className="text-gray-400 text-sm mt-4 tracking-wider">
                    ELEGANT • STYLISH • TIMELESS
                  </p>

                </div>

              </div>

            </div>

          </div>

        </div>

      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">

        <div className="text-center mb-10">

          <p className="text-xs tracking-[0.3em] uppercase text-[#a8875b] font-semibold">
            Explore
          </p>

          <h2 className="text-3xl md:text-4xl font-serif text-gray-900 mt-3">
            Shop By Style
          </h2>

          <p className="text-gray-500 mt-3">
            Find your perfect look from our curated collections.
          </p>

        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">

          <a
            href="/products"
            className="group bg-white rounded-2xl border border-gray-100 p-8 text-center shadow-sm hover:shadow-xl hover:-translate-y-1 transition duration-300"
          >
            <div className="w-16 h-16 mx-auto rounded-full bg-[#f8f0e4] flex items-center justify-center text-3xl text-[#a8875b]">
              ✦
            </div>

            <h3 className="text-xl font-serif text-gray-900 mt-5">
              Salwar Sets
            </h3>

            <p className="text-gray-500 text-sm mt-2">
              Elegant traditional styles
            </p>

            <span className="inline-block mt-5 text-sm font-semibold text-[#a8875b]">
              Explore Collection →
            </span>

          </a>

          <a
            href="/products"
            className="group bg-white rounded-2xl border border-gray-100 p-8 text-center shadow-sm hover:shadow-xl hover:-translate-y-1 transition duration-300"
          >
            <div className="w-16 h-16 mx-auto rounded-full bg-[#f8f0e4] flex items-center justify-center text-3xl text-[#a8875b]">
              ◇
            </div>

            <h3 className="text-xl font-serif text-gray-900 mt-5">
              Co-Ord Sets
            </h3>

            <p className="text-gray-500 text-sm mt-2">
              Modern everyday elegance
            </p>

            <span className="inline-block mt-5 text-sm font-semibold text-[#a8875b]">
              Explore Collection →
            </span>

          </a>

          <a
            href="/products"
            className="group bg-white rounded-2xl border border-gray-100 p-8 text-center shadow-sm hover:shadow-xl hover:-translate-y-1 transition duration-300"
          >
            <div className="w-16 h-16 mx-auto rounded-full bg-[#f8f0e4] flex items-center justify-center text-3xl text-[#a8875b]">
              ♡
            </div>

            <h3 className="text-xl font-serif text-gray-900 mt-5">
              New Arrivals
            </h3>

            <p className="text-gray-500 text-sm mt-2">
              Fresh styles for you
            </p>

            <span className="inline-block mt-5 text-sm font-semibold text-[#a8875b]">
              Shop Now →
            </span>

          </a>

        </div>

      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">

        <div className="bg-white rounded-3xl border border-gray-100 shadow-sm overflow-hidden">

          <div className="grid grid-cols-1 md:grid-cols-2">

            <div className="bg-[#e9dfd0] min-h-[320px] flex items-center justify-center">

              <div className="text-center">

                <p className="text-[#8f7148] text-sm tracking-[0.3em] uppercase">
                  Curated For You
                </p>

                <h2 className="text-4xl md:text-5xl font-serif text-[#2b2520] mt-4">
                  Timeless
                  <br />
                  Fashion
                </h2>

                <p className="text-[#665b50] mt-4">
                  Simple. Elegant. Beautiful.
                </p>

              </div>

            </div>

            <div className="p-8 md:p-12 flex flex-col justify-center">

              <p className="text-xs tracking-[0.3em] uppercase text-[#a8875b] font-semibold">
                Why E-Shop?
              </p>

              <h2 className="text-3xl font-serif text-gray-900 mt-3">
                Fashion made for you
              </h2>

              <p className="text-gray-500 leading-7 mt-4">
                Discover carefully selected styles that combine
                comfort, quality and modern elegance. From
                everyday looks to special occasions, find
                something that feels uniquely yours.
              </p>

              <a
                href="/products"
                className="mt-7 inline-flex w-fit bg-[#1c1917] text-white px-7 py-3.5 rounded-xl font-semibold hover:bg-[#332d29] transition"
              >
                Discover More
              </a>

            </div>

          </div>

        </div>

      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">

          <div className="bg-white rounded-2xl border border-gray-100 p-7 text-center">

            <div className="text-3xl">
              ✦
            </div>

            <h3 className="font-semibold text-gray-900 mt-4">
              Quality Fashion
            </h3>

            <p className="text-sm text-gray-500 mt-2">
              Carefully selected styles and quality fabrics.
            </p>

          </div>

          <div className="bg-white rounded-2xl border border-gray-100 p-7 text-center">

            <div className="text-3xl">
              ♡
            </div>

            <h3 className="font-semibold text-gray-900 mt-4">
              Elegant Designs
            </h3>

            <p className="text-sm text-gray-500 mt-2">
              Modern designs with timeless elegance.
            </p>

          </div>

          <div className="bg-white rounded-2xl border border-gray-100 p-7 text-center">

            <div className="text-3xl">
              ◇
            </div>

            <h3 className="font-semibold text-gray-900 mt-4">
              Easy Shopping
            </h3>

            <p className="text-sm text-gray-500 mt-2">
              Simple and secure online shopping experience.
            </p>

          </div>

        </div>

      </section>

      <section className="bg-[#1c1917]">

        <div className="max-w-4xl mx-auto px-6 py-16 text-center">

          <p className="text-xs tracking-[0.3em] uppercase text-[#d6b98c] font-semibold">
            E-Shop
          </p>

          <h2 className="text-3xl md:text-4xl font-serif text-white mt-4">
            Your style. Your story.
          </h2>

          <p className="text-gray-400 mt-4">
            Discover fashion that feels as beautiful as it looks.
          </p>

          <a
            href="/products"
            className="inline-block mt-8 bg-[#d6b98c] text-[#1c1917] px-8 py-3.5 rounded-xl font-semibold hover:bg-[#e5cea5] transition"
          >
            Explore Collection
          </a>

        </div>

      </section>

    </div>
  );
}

function App() {
  return (
    <BrowserRouter>

      <Navbar />

      <Routes>

        <Route
          path="/"
          element={<Home />}
        />

        <Route
          path="/login"
          element={<Login />}
        />

        <Route
          path="/register"
          element={<Register />}
        />

        <Route
          path="/products"
          element={<Products />}
        />

        <Route
          path="/products/:id"
          element={<ProductDetail />}
        />

        <Route element={<ProtectedRoute />}>
          <Route
            path="/cart"
            element={<Cart />}
          />
        </Route>

        <Route element={<ProtectedRoute />}>
          <Route
            path="/checkout"
            element={<Checkout />}
          />
        </Route>

        <Route element={<ProtectedRoute />}>
          <Route
            path="/orders"
            element={<Orders />}
          />
        </Route>

        <Route element={<ProtectedRoute />}>
          <Route
            path="/profile"
            element={<Profile />}
          />
        </Route>

        <Route element={<ProtectedRoute />}>
          <Route
            path="/dashboard"
            element={<Dashboard />}
          />
        </Route>

        <Route
          path="/contact"
          element={<Contact />}
        />

        <Route element={<ProtectedRoute />}>
        <Route
           path="/recommendations"
           element={<Recommendations />}
        />
        </Route>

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