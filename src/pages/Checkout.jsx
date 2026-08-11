import { useState } from "react";
import { useSelector } from "react-redux";
import { Link, useNavigate } from "react-router-dom";

import axiosInstance from "../api/axiosInstance";

function Checkout() {
  const { items } = useSelector((state) => state.cart);

  const navigate = useNavigate();

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const totalAmount = items.reduce((total, item) => {
    return (
      total +
      Number(item.product?.price || 0) * item.quantity
    );
  }, 0);

  const handlePlaceOrder = async () => {
    console.log("Place Order button clicked");

    try {
      setLoading(true);
      setError("");

      const response = await axiosInstance.post("/orders");

      console.log("Order response:", response.data);

      if (response.data.success) {
        alert("Order placed successfully!");

        navigate("/orders");
      }
    } catch (error) {
      console.error("Place order error:", error);

      setError(
        error.response?.data?.message ||
          "Failed to place order"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 px-4 py-8">
      <div className="max-w-4xl mx-auto">

        <h1 className="text-3xl font-bold text-gray-900 mb-8">
          Checkout
        </h1>

        {error && (
          <div className="mb-5 bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg">
            {error}
          </div>
        )}

        <div className="bg-white rounded-xl shadow-sm border p-6">

          <h2 className="text-xl font-semibold mb-5">
            Order Summary
          </h2>

          {items.length === 0 ? (
            <div className="text-center py-8">

              <p className="text-gray-500">
                Your cart is empty.
              </p>

              <Link
                to="/products"
                className="inline-block mt-5 bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700"
              >
                Browse Products
              </Link>

            </div>
          ) : (
            <>
              {items.map((item) => (
                <div
                  key={item.product._id}
                  className="flex justify-between items-center border-b py-4"
                >

                  <div>
                    <p className="font-semibold text-gray-900">
                      {item.product.name}
                    </p>

                    <p className="text-gray-500 mt-1">
                      Quantity: {item.quantity}
                    </p>

                    <p className="text-gray-500">
                      Price: ₹{item.product.price}
                    </p>
                  </div>

                  <p className="font-semibold text-gray-900">
                    ₹
                    {Number(item.product.price) *
                      item.quantity}
                  </p>

                </div>
              ))}

              <div className="flex justify-between text-xl font-bold mt-6">
                <span>Total</span>

                <span>
                  ₹{totalAmount}
                </span>
              </div>

              <button
                type="button"
                onClick={handlePlaceOrder}
                disabled={loading}
                className="w-full mt-6 bg-green-600 hover:bg-green-700 text-white py-4 rounded-lg font-semibold cursor-pointer disabled:bg-gray-400 disabled:cursor-not-allowed"
              >
                {loading
                  ? "Placing Order..."
                  : "Place Order"}
              </button>

              <Link
                to="/cart"
                className="block text-center mt-4 text-blue-600 hover:text-blue-800"
              >
                ← Back to Cart
              </Link>

            </>
          )}

        </div>
      </div>
    </div>
  );
}

export default Checkout;