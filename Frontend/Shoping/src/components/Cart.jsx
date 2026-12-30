
import React, { useEffect, useState } from "react";
import axios from "axios";

export default function Cart({ refresh, setRefresh }) {
  const [cart, setCart] = useState({
    items: [],
    subtotal: 0,
    discount: 0,
    finalAmount: 0,
  });

  const [error, setError] = useState("");

  useEffect(() => {
    console.log("Cart useEffect triggered");
    console.log("Refresh value:", refresh);

    async function getCart() {
      try {
        setError("");

        const response = await axios.get("http://localhost:3030/cart");

        console.log("Backend cart response:", response.data);

        setCart(response.data);
      } catch (error) {
        setError("Failed to load cart. Please try again.");
        console.log("Cart API error:", error);
      }
    }

    getCart();
  }, [refresh]);

  async function removeCart(productId) {
    try {
      setError("");

      await axios.delete(`http://localhost:3030/cart/${productId}`);

      setRefresh((prev) => prev + 1);
    } catch (error) {
      setError("Failed to remove product. Please try again.");
      console.log(error);
    }
  }

  return (
    <>
      <div className="col-12">
        <div className="card p-3">
          <h3 className="text-center">Purchase Summary</h3>
          <hr />

          {error && (
            <p className="text-danger text-center">{error}</p>
          )}

          {cart.items.length === 0 ? (
            <p className="text-center text-muted">
              Your cart is empty.
            </p>
          ) : (
            cart.items.map((item) => (
              <div key={item.product._id}>
                <h6>{item.product.name}</h6>
                <p>Price: ₹{item.product.price}</p>
                <p>Quantity: {item.quantity}</p>

                <button
                  className="btn btn-danger btn-sm"
                  onClick={() => removeCart(item.product._id)}
                >
                  Remove
                </button>
                <hr />
              </div>
            ))
          )}

          <p>Subtotal: ₹{cart.subtotal}</p>
          <p className="text-success">
            Discount: ₹{cart.discount}
          </p>
          <h5>Final Amount: ₹{cart.finalAmount}</h5>
        </div>
      </div>
    </>
  );
}
