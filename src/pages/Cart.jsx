import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";

import axiosInstance from "../api/axiosInstance";
import {
  setCart,
  increaseQuantity,
  decreaseQuantity,
  removeFromCart,
} from "../redux/slices/cartSlice";

function Cart() {
  const dispatch = useDispatch();

  const { items } = useSelector((state) => state.cart);
  const { isAuthenticated } = useSelector((state) => state.auth);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchCart = async () => {
      if (!isAuthenticated) {
        setLoading(false);
        return;
      }

      try {
        setLoading(true);
        setError("");

        const response = await axiosInstance.get("/cart");

        const cartItems = response.data.cart?.items || [];

        dispatch(setCart(cartItems));
      } catch (error) {
        console.error("Get cart error:", error);

        setError(
          error.response?.data?.message ||
            "Failed to load cart"
        );
      } finally {
        setLoading(false);
      }
    };

    fetchCart();
  }, [dispatch, isAuthenticated]);

  const handleIncrease = async (item) => {
    try {
      const productId = item.product._id;
      const newQuantity = item.quantity + 1;

      if (newQuantity > item.product.stock) {
        alert("Not enough stock available");
        return;
      }

      await axiosInstance.put(`/cart/${productId}`, {
        quantity: newQuantity,
      });

      dispatch(increaseQuantity(productId));
    } catch (error) {
      console.error("Increase quantity error:", error);

      alert(
        error.response?.data?.message ||
          "Failed to increase quantity"
      );
    }
  };

  const handleDecrease = async (item) => {
    try {
      const productId = item.product._id;

      if (item.quantity <= 1) {
        return;
      }

      const newQuantity = item.quantity - 1;

      await axiosInstance.put(`/cart/${productId}`, {
        quantity: newQuantity,
      });

      dispatch(decreaseQuantity(productId));
    } catch (error) {
      console.error("Decrease quantity error:", error);

      alert(
        error.response?.data?.message ||
          "Failed to decrease quantity"
      );
    }
  };

  const handleRemove = async (productId) => {
    try {
      await axiosInstance.delete(`/cart/${productId}`);

      dispatch(removeFromCart(productId));
    } catch (error) {
      console.error("Remove cart item error:", error);

      alert(
        error.response?.data?.message ||
          "Failed to remove product"
      );
    }
  };

  const totalAmount = items.reduce((total, item) => {
    return (
      total +
      Number(item.product?.price || 0) * item.quantity
    );
  }, 0);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-gray-600 text-lg">
          Loading cart...
        </p>
      </div>
    );
  }

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center">
        <h2 className="text-2xl font-bold text-gray-800">
          Please login to view your cart
        </h2>

        <Link
          to="/login"
          className="mt-5 bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700"
        >
          Login
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 px-4 py-8">
      <div className="max-w-5xl mx-auto">

        <div className="flex items-center justify-between mb-8">
          <h1 className="text-3xl font-bold text-gray-900">
            Shopping Cart
          </h1>

          <Link
            to="/products"
            className="text-blue-600 hover:text-blue-800"
          >
            ← Continue Shopping
          </Link>
        </div>

        {error && (
          <div className="mb-5 bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg">
            {error}
          </div>
        )}

        {items.length === 0 ? (
          <div className="bg-white rounded-xl shadow-sm border p-10 text-center">
            <h2 className="text-2xl font-semibold text-gray-800">
              Your cart is empty
            </h2>

            <p className="text-gray-500 mt-2">
              Add some products to your cart.
            </p>

            <Link
              to="/products"
              className="inline-block mt-6 bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700"
            >
              Browse Products
            </Link>
          </div>
        ) : (
          <div className="space-y-5">

            {items.map((item) => (
              <div
                key={item.product._id}
                className="bg-white rounded-xl shadow-sm border p-5"
              >
                <div className="flex flex-col md:flex-row gap-5">

                  <div className="w-full md:w-32 h-32 bg-gray-100 rounded-lg overflow-hidden flex items-center justify-center">
                    {item.product.image ? (
                      <img
                        src={item.product.image}
                        alt={item.product.name}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <span className="text-gray-400">
                        No Image
                      </span>
                    )}
                  </div>

                  <div className="flex-1">

                    <p className="text-sm text-blue-600">
                      {item.product.category}
                    </p>

                    <h2 className="text-xl font-semibold text-gray-900 mt-1">
                      {item.product.name}
                    </h2>

                    <p className="text-lg font-bold text-gray-800 mt-2">
                      ₹{item.product.price}
                    </p>

                    <div className="flex items-center gap-3 mt-4">

                      <button
                        onClick={() =>
                          handleDecrease(item)
                        }
                        disabled={item.quantity <= 1}
                        className="w-9 h-9 rounded-lg border border-gray-300 font-bold hover:bg-gray-100 disabled:opacity-40"
                      >
                        −
                      </button>

                      <span className="w-8 text-center font-semibold">
                        {item.quantity}
                      </span>

                      <button
                        onClick={() =>
                          handleIncrease(item)
                        }
                        disabled={
                          item.quantity >=
                          item.product.stock
                        }
                        className="w-9 h-9 rounded-lg border border-gray-300 font-bold hover:bg-gray-100 disabled:opacity-40"
                      >
                        +
                      </button>

                    </div>

                    <button
                      onClick={() =>
                        handleRemove(item.product._id)
                      }
                      className="mt-4 text-red-600 hover:text-red-800 text-sm font-medium"
                    >
                      Remove
                    </button>

                  </div>

                  <div className="text-right">
                    <p className="text-sm text-gray-500">
                      Item Total
                    </p>

                    <p className="text-xl font-bold text-gray-900 mt-1">
                      ₹
                      {Number(item.product.price) *
                        item.quantity}
                    </p>
                  </div>

                </div>
              </div>
            ))}

            <div className="bg-white rounded-xl shadow-sm border p-6">

              <div className="flex justify-between text-xl font-bold">
                <span>Total</span>

                <span>
                  ₹{totalAmount}
                </span>
              </div>

              <button
                className="w-full mt-5 bg-green-600 text-white py-3 rounded-lg font-semibold hover:bg-green-700"
              >
                Proceed to Checkout
              </button>

            </div>

          </div>
        )}

      </div>
    </div>
  );
}

export default Cart;
