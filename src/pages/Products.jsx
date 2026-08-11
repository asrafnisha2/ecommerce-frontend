import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import axiosInstance from "../api/axiosInstance";

function Products() {
  const [products, setProducts] = useState([]);

  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("");
  const [minPrice, setMinPrice] = useState("");
  const [maxPrice, setMaxPrice] = useState("");
  const [sort, setSort] = useState("");

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const fetchProducts = async () => {
    try {
      setLoading(true);
      setError("");

      const params = {};

      if (search) params.search = search;
      if (category) params.category = category;
      if (minPrice) params.minPrice = minPrice;
      if (maxPrice) params.maxPrice = maxPrice;
      if (sort) params.sort = sort;

      const response = await axiosInstance.get("/products", {
        params,
      });

      setProducts(response.data.products || []);
    } catch (error) {
      console.error("Products error:", error);

      setError(
        error.response?.data?.message ||
          "Failed to load products"
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    fetchProducts();
  };

  const handleReset = () => {
    setSearch("");
    setCategory("");
    setMinPrice("");
    setMaxPrice("");
    setSort("");

    setTimeout(() => {
      fetchProducts();
    }, 0);
  };

  return (
    <div className="min-h-screen bg-gray-50">

      {/* Header */}
      <div className="bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 py-8">

          <h1 className="text-3xl md:text-4xl font-bold text-gray-900">
            Our Products
          </h1>

          <p className="mt-2 text-gray-600">
            Find the perfect products for you.
          </p>

        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-8">

        {/* Filters */}
        <div className="bg-white rounded-xl shadow-sm border p-5 mb-8">

          <h2 className="text-lg font-semibold text-gray-900 mb-4">
            Search & Filter
          </h2>

          {/* Search */}
          <form
            onSubmit={handleSearch}
            className="flex flex-col sm:flex-row gap-3 mb-4"
          >
            <input
              type="text"
              placeholder="Search products..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="flex-1 border border-gray-300 rounded-lg px-4 py-2.5 outline-none focus:ring-2 focus:ring-blue-500"
            />

            <button
              type="submit"
              className="bg-blue-600 text-white px-6 py-2.5 rounded-lg font-medium hover:bg-blue-700"
            >
              Search
            </button>
          </form>

          {/* Other Filters */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">

            <input
              type="text"
              placeholder="Category"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="border border-gray-300 rounded-lg px-4 py-2.5 outline-none focus:ring-2 focus:ring-blue-500"
            />

            <input
              type="number"
              placeholder="Min Price"
              value={minPrice}
              onChange={(e) => setMinPrice(e.target.value)}
              className="border border-gray-300 rounded-lg px-4 py-2.5 outline-none focus:ring-2 focus:ring-blue-500"
            />

            <input
              type="number"
              placeholder="Max Price"
              value={maxPrice}
              onChange={(e) => setMaxPrice(e.target.value)}
              className="border border-gray-300 rounded-lg px-4 py-2.5 outline-none focus:ring-2 focus:ring-blue-500"
            />

            <select
              value={sort}
              onChange={(e) => setSort(e.target.value)}
              className="border border-gray-300 rounded-lg px-4 py-2.5 outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="">Sort By</option>
              <option value="price_asc">
                Price: Low to High
              </option>
              <option value="price_desc">
                Price: High to Low
              </option>
              <option value="name_asc">
                Name: A to Z
              </option>
              <option value="name_desc">
                Name: Z to A
              </option>
            </select>

            <div className="flex gap-2">
              <button
                onClick={fetchProducts}
                className="flex-1 bg-green-600 text-white px-4 py-2.5 rounded-lg font-medium hover:bg-green-700"
              >
                Apply
              </button>

              <button
                onClick={handleReset}
                className="flex-1 bg-gray-200 text-gray-800 px-4 py-2.5 rounded-lg font-medium hover:bg-gray-300"
              >
                Reset
              </button>
            </div>

          </div>
        </div>

        {/* Loading */}
        {loading && (
          <div className="text-center py-10">
            <p className="text-gray-600">
              Loading products...
            </p>
          </div>
        )}

        {/* Error */}
        {error && (
          <div className="bg-red-50 border border-red-200 text-red-600 rounded-lg p-4 mb-6">
            {error}
          </div>
        )}

        {/* Products */}
        {!loading && !error && (
          <>
            {products.length === 0 ? (
              <div className="bg-white rounded-xl p-10 text-center shadow-sm">
                <h3 className="text-xl font-semibold text-gray-800">
                  No products found
                </h3>

                <p className="text-gray-500 mt-2">
                  Try changing your search or filters.
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">

                {products.map((product) => (
                  <div
                    key={product._id}
                    className="bg-white rounded-xl shadow-sm border overflow-hidden hover:shadow-lg transition"
                  >

                    {/* Image */}
                    <div className="h-56 bg-gray-100 flex items-center justify-center">

                      {product.image ? (
                        <img
                          src={product.image}
                          alt={product.name}
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <span className="text-gray-400">
                          No Image
                        </span>
                      )}

                    </div>

                    {/* Product Info */}
                    <div className="p-5">

                      <p className="text-sm text-blue-600 font-medium">
                        {product.category}
                      </p>

                      <h3 className="text-lg font-semibold text-gray-900 mt-1 line-clamp-1">
                        {product.name}
                      </h3>

                      <p className="text-gray-500 text-sm mt-2 line-clamp-2">
                        {product.description}
                      </p>

                      <div className="flex items-center justify-between mt-4">

                        <span className="text-xl font-bold text-gray-900">
                          ₹{product.price}
                        </span>

                        <span
                          className={`text-sm font-medium ${
                            product.stock > 0
                              ? "text-green-600"
                              : "text-red-600"
                          }`}
                        >
                          {product.stock > 0
                            ? `${product.stock} in stock`
                            : "Out of stock"}
                        </span>

                      </div>

                      {/* Button */}
                      <Link
                        to={`/products/${product._id}`}
                        className="block text-center bg-blue-600 text-white mt-5 px-4 py-2.5 rounded-lg font-medium hover:bg-blue-700"
                      >
                        View Details
                      </Link>

                    </div>
                  </div>
                ))}

              </div>
            )}
          </>
        )}

      </div>
    </div>
  );
}

export default Products;