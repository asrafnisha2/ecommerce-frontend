import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import axiosInstance from "../api/axiosInstance";

function Orders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const response = await axiosInstance.get("/orders");

        setOrders(response.data.orders || []);
      } catch (error) {
        console.error("Orders error:", error);

        setError(
          error.response?.data?.message ||
            "Failed to load orders"
        );
      } finally {
        setLoading(false);
      }
    };

    fetchOrders();
  }, []);

  if (loading) {
    return <p>Loading orders...</p>;
  }

  if (error) {
    return <p>{error}</p>;
  }

  return (
    <div>
      <h2>My Orders</h2>

      {orders.length === 0 ? (
        <>
          <p>No orders found.</p>

          <Link to="/products">
            Start Shopping
          </Link>
        </>
      ) : (
        <>
          {orders.map((order) => (
            <div key={order._id}>
              <h3>
                Order ID: {order._id}
              </h3>

              <p>
                Total: ₹{order.totalAmount}
              </p>

              <p>
                Status: {order.status}
              </p>

              <p>
                Date:{" "}
                {new Date(
                  order.createdAt
                ).toLocaleDateString()}
              </p>

              <h4>Items:</h4>

              {order.items.map((item) => (
                <div key={item._id}>
                  <p>
                    {item.name} × {item.quantity}
                  </p>

                  <p>
                    ₹{item.price}
                  </p>
                </div>
              ))}

              <hr />
            </div>
          ))}
        </>
      )}
    </div>
  );
}

export default Orders;