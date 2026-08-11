import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";

import axiosInstance from "../api/axiosInstance";
import { addToCart } from "../redux/slices/cartSlice";

function ProductDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const { isAuthenticated } = useSelector(
    (state) => state.auth
  );

  const [product, setProduct] = useState(null);
  const [quantity, setQuantity] = useState(1);

  const [loading, setLoading] = useState(true);
  const [adding, setAdding] = useState(false);

  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await axiosInstance.get(
          `/products/${id}`
        );

        setProduct(response.data.product);
      } catch (error) {
        console.error("Product detail error:", error);

        setError(
          error.response?.data?.message ||
            "Failed to load product"
        );
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
  }, [id]);

  const handleIncrease = () => {
    if (product && quantity < product.stock) {
      setQuantity((prev) => prev + 1);
    }
  };

  const handleDecrease = () => {
    if (quantity > 1) {
      setQuantity((prev) => prev - 1);
    }
  };

  const handleAddToCart = async () => {
    if (!isAuthenticated) {
      navigate("/login");
      return;
    }

    try {
      setAdding(true);
      setMessage("");
      setError("");

      await axiosInstance.post("/cart", {
        productId: product._id,
        quantity,
      });

      dispatch(addToCart(product));

      setMessage(
        "Product added to cart successfully!"
      );
    } catch (error) {
      console.error("Add to cart error:", error);

      setError(
        error.response?.data?.message ||
          "Failed to add product to cart"
      );
    } finally {
      setAdding(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-gray-600">
          Loading product...
        </p>
      </div>
    );
  }

  if (error && !product) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center px-4">
        <p className="text-red-600 text-lg">
          {error}
        </p>

        <Link
          to="/products"
          className="mt-4 bg-blue-600 text-white px-5 py-2 rounded-lg hover:bg-blue-700"
        >
          Back to Products
        </Link>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p>Product not found.</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">

      <div className="max-w-6xl mx-auto px-4 py-8">

        {/* Back */}
        <Link
          to="/products"
          className="inline-flex items-center text-blue-600 hover:text-blue-800 mb-6"
        >
          ← Back to Products
        </Link>

        <div className="bg-white rounded-2xl shadow-sm border overflow-hidden">

          <div className="grid grid-cols-1 md:grid-cols-2">

            {/* Product Image */}
            <div className="bg-gray-100 min-h-[350px] md:min-h-[500px] flex items-center justify-center">

              {product.image ? (
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full max-h-[500px] object-cover"
                />
              ) : (
                <span className="text-gray-400 text-lg">
                  No Image Available
                </span>
              )}

            </div>

            {/* Product Details */}
            <div className="p-6 md:p-10">

              {/* Category */}
              <p className="text-blue-600 font-medium">
                {product.category}
              </p>

              {/* Name */}
              <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mt-2">
                {product.name}
              </h1>

              {/* Price */}
              <p className="text-3xl font-bold text-gray-900 mt-6">
                ₹{product.price}
              </p>

              {/* Description */}
              <div className="mt-6">
                <h3 className="text-lg font-semibold text-gray-900">
                  Description
                </h3>

                <p className="text-gray-600 mt-2 leading-7">
                  {product.description}
                </p>
              </div>

              {/* Stock */}
              <div className="mt-6">
                {product.stock > 0 ? (
                  <p className="text-green-600 font-medium">
                    ✓ {product.stock} items available
                  </p>
                ) : (
                  <p className="text-red-600 font-medium">
                    Out of stock
                  </p>
                )}
              </div>

              {/* Quantity */}
              {product.stock > 0 && (
                <div className="mt-6">

                  <p className="font-semibold text-gray-900 mb-2">
                    Quantity
                  </p>

                  <div className="flex items-center gap-3">

                    <button
                      onClick={handleDecrease}
                      disabled={quantity <= 1}
                      className="w-10 h-10 rounded-lg border border-gray-300 text-lg font-bold hover:bg-gray-100 disabled:opacity-40"
                    >
                      −
                    </button>

                    <span className="w-10 text-center font-semibold">
                      {quantity}
                    </span>

                    <button
                      onClick={handleIncrease}
                      disabled={
                        quantity >= product.stock
                      }
                      className="w-10 h-10 rounded-lg border border-gray-300 text-lg font-bold hover:bg-gray-100 disabled:opacity-40"
                    >
                      +
                    </button>

                  </div>
                </div>
              )}

              {/* Success Message */}
              {message && (
                <div className="mt-5 bg-green-50 border border-green-200 text-green-700 px-4 py-3 rounded-lg">
                  {message}
                </div>
              )}

              {/* Error Message */}
              {error && product && (
                <div className="mt-5 bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg">
                  {error}
                </div>
              )}

              {/* Add to Cart */}
              <button
                onClick={handleAddToCart}
                disabled={
                  product.stock === 0 || adding
                }
                className="w-full mt-6 bg-blue-600 text-white py-3 rounded-lg font-semibold text-lg hover:bg-blue-700 disabled:bg-gray-400 disabled:cursor-not-allowed"
              >
                {adding
                  ? "Adding..."
                  : product.stock === 0
                  ? "Out of Stock"
                  : "Add to Cart"}
              </button>

              {/* View Cart */}
              {isAuthenticated && (
                <Link
                  to="/cart"
                  className="block text-center w-full mt-3 border border-blue-600 text-blue-600 py-3 rounded-lg font-semibold hover:bg-blue-50"
                >
                  View Cart
                </Link>
              )}

            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ProductDetail;