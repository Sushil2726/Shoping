
import React, { useEffect, useState } from "react";
import axios from "axios";
import "../Product.css";

import Cart from "./Cart";

export default function Product() {
  const [products, setProducts] = useState([]);
  const [refresh, setRefresh] = useState(0);
  const [error, setError] = useState("");

  useEffect(() => {
    async function getProduct() {
      try {
        setError("");

        const response = await axios.get("http://localhost:3030/product");

        setProducts(response.data.data);
        console.log(response.data.data);

      } catch (error) {
        setError("Failed to load products. Please try again.");
        console.log(error);
      }
    }

    getProduct();
  }, []);

  async function addCart(productId) {
    try {
      setError("");

      await axios.post("http://localhost:3030/cart", {
        productId: productId
      });

      alert("Product added to cart");

      setRefresh((prev) => prev + 1);

    } catch (error) {
      setError("Failed to add product to cart. Please try again.");
      console.log(error);
    }
  }

  return (
    <>
      <h1 className="heading">Shopping Mart</h1>

      {error && (
        <p className="text-danger text-center">{error}</p>
      )}

      <div className="container">
        <div className="row">
          <div className="col-md-8">
            <div className="row">
              {products.map((product) => (
                <div className="col-6 col-md-6 col-lg-4 mb-4" key={product._id}>
                  <section className="card h-100">
                    <img
                      src={product.image}
                      className="card-img-top"
                      alt={product.name}
                      style={{
                        height: "200px",
                        objectFit: "contain",
                      }}
                    />

                    <div className="card-body d-flex flex-column">
                      <h5 className="card-title">{product.name}</h5>

                      <p className="card-text">{product.description}</p>
<h5>₹{product.price}</h5>

<p className="text-success">
  {
     `${product.discount}% off on cart above ₹5000`
     }
</p>
                      <h5>₹{product.price}</h5>

                      <button
                        className="btn btn-primary mt-auto"
                        onClick={() => addCart(product._id)}
                      >
                        Add
                      </button>
                    </div>
                  </section>
                </div>
              ))}
            </div>
          </div>

          <div className="col-md-4">
            <Cart
              refresh={refresh}
              setRefresh={setRefresh}
            />
          </div>
        </div>
      </div>
    </>
  );
}
