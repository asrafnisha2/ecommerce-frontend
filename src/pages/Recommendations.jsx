import { useEffect, useState } from "react";
import axiosInstance from "../api/axiosInstance";

function Recommendations() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchRecommendations = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await axiosInstance.get(
          "/analytics/recommendations"
        );

        setProducts(response.data.recommendations || []);
      } catch (error) {
        console.error(
          "Recommendation error:",
          error
        );

        setError(
          error.response?.data?.message ||
            "Failed to load recommendations"
        );
      } finally {
        setLoading(false);
      }
    };

    fetchRecommendations();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen bg-[#f8f5f0] flex items-center justify-center">
        <p className="text-gray-600 text-lg">
          Loading recommendations...
        </p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-[#f8f5f0] flex items-center justify-center p-6">
        <div className="bg-white rounded-2xl shadow-sm border p-8 text-center">
          <p className="text-red-600">
            {error}
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#f8f5f0]">

      <div className="max-w-7xl mx-auto px-4 py-10">

        <div className="text-center mb-10">
          <p className="text-xs tracking-[0.3em] uppercase text-[#a8875b] font-semibold">
            For You
          </p>

          <h1 className="text-3xl md:text-4xl font-serif text-gray-900 mt-3">
            Recommended Products
          </h1>

          <p className="text-gray-500 mt-3">
            Products selected specially for you.
          </p>
        </div>

        {products.length === 0 ? (
          <div className="bg-white rounded-2xl shadow-sm border p-10 text-center">
            <h2 className="text-xl font-semibold text-gray-800">
              No recommendations available
            </h2>

            <p className="text-gray-500 mt-2">
              Check back after adding more products.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">

            {products.map((product) => (
              <div
                key={product._id}
                className="bg-white rounded-2xl border border-gray-100 overflow-hidden shadow-sm hover:shadow-lg transition"
              >

                <div className="h-56 bg-gray-100">

                  {product.image ? (
                    <img
                      src={product.image}
                      alt={product.name}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="h-full flex items-center justify-center text-gray-400">
                      No Image
                    </div>
                  )}

                </div>

                <div className="p-5">

                  <p className="text-sm text-[#a8875b] font-medium">
                    {product.category}
                  </p>

                  <h3 className="text-lg font-semibold text-gray-900 mt-1">
                    {product.name}
                  </h3>

                  <p className="text-gray-500 text-sm mt-2 line-clamp-2">
                    {product.description}
                  </p>

                  <div className="mt-4 flex items-center justify-between">

                    <span className="text-xl font-bold text-gray-900">
                      ₹{product.price}
                    </span>

                    <span className="text-sm text-green-600">
                      Recommended
                    </span>

                  </div>

                </div>

              </div>
            ))}

          </div>
        )}

      </div>

    </div>
  );
}

export default Recommendations;