
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

const app = express();

const productRoutes = require("./routes/productRoute.js");
const cartRoutes = require("./routes/cartRoute.js");

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

mongoose.connect(process.env.MONGO_URL)
    .then(() => console.log("MongoDB Connected Successfully"))
    .catch((error) => console.log("MongoDB Connection Failed:", error));

app.use("/product", productRoutes);
app.use("/cart", cartRoutes);
/*
app.get("/product", async (req, res) => {
  try {
    const data = await Product.find();

    res.status(200).json({
    
      data: data
    });

  } catch (error) {
    res.status(500).json({
      message: "Error fetching products",
      error: error.message
    });
  }
});


app.post("/product", async (req, res) => {

  const { name, description, price, image, stock } = req.body;

  try {

    const newp = new Product({
      name: name,
      description: description,
      price: price,
      image: image,
      stock: stock
    });

    await newp.save();
res.status(200).json({
  message :"product is saved"
})
  } catch (error) {

    res.status(500).json({
      message: "Error adding product",
      error: error.message
    });

  }

});

app.put("/product/:id", async (req, res) => {

  const { id } = req.params;

  const { name, description, price, discount, image, stock } = req.body;

  try {

    const updatedProduct = await Product.findByIdAndUpdate(
      id,
      {
        name,
        description,
        price,
        discount,
        image,
        stock
      },
      { new: true, runValidators: true }
    );

    if (!updatedProduct) {
      return res.status(404).json({
        message: "Product not found"
      });
    }

    res.status(200).json({
      message: "Product updated successfully",
      data: updatedProduct
    });

  } catch (error) {
    res.status(500).json({
      message: "Failed to update product",
      error: error.message
    });
  }

});


app.delete("/product/:id", async (req, res) => {
  let { id } = req.params;

  try {
    let user = await Product.findByIdAndDelete(id);

    if (!user) {
      return res.status(404).json({
        message: "Product not found"
      });
    }

    res.status(200).json({
      message: "Product deleted successfully",
      data: user
    });

  } catch (error) {
    res.status(500).json({
      message: "Failed to delete product",
      error: error.message
    });
  }
});




const calculateCartTotal = (items) => {

  let subtotal = 0;

  items.forEach((item) => {
    subtotal += item.product.price * item.quantity;
  });

  let discount = 0;

  if (subtotal > 5000) {
    discount = (subtotal * 10) / 100;
  }

  const finalAmount = subtotal - discount;

  return {
    subtotal,
    discount,
    finalAmount
  };
};


app.post("/cart", async (req, res) => {

  const { productId, quantity } = req.body;

  try {

    let cart = await Cart.findOne();

    if (!cart) {
      cart = new Cart({ items: [] });
    }

    const existingProduct = cart.items.find(
      (item) => item.product.toString() === productId
    );

    if (existingProduct) {
      existingProduct.quantity += quantity || 1;
    } else {
      cart.items.push({
        product: productId,
        quantity: quantity || 1
      });
    }

    await cart.save();

    res.status(201).json({
      message: "Product added to cart successfully",
      data: cart
    });

  } catch (error) {

    res.status(500).json({
      message: "Failed to add product to cart",
      error: error.message
    });

  }

});

app.delete("/cart/:id", async (req, res) => {

  const { id } = req.params;

  try {

    let cart = await Cart.findOne();

    if (!cart) {
      return res.status(404).json({
        message: "Cart not found"
      });
    }

    cart.items = cart.items.filter(
      (item) => item.product.toString() !== id
    );

    await cart.save();

    res.status(200).json({
      message: "Product removed from cart successfully",
      cart: cart.items
    });

  } catch (error) {

    res.status(500).json({
      message: "Failed to remove product",
      error: error.message
    });

  }

});

app.get("/cart", async (req, res) => {
  try {
    const cart = await Cart.findOne().populate("items.product");

    if (!cart) {
      return res.status(200).json({
        message: "Cart is empty",
        cart: [],
        subtotal: 0,
        discount: 0,
        finalAmount: 0
      });
    }

    // Remove cart items whose products no longer exist
    cart.items = cart.items.filter((item) => item.product !== null);

    await cart.save();

    const summary = calculateCartTotal(cart.items);

    res.status(200).json({
      message: "Cart fetched successfully",
 
      ...summary
    });

  } catch (error) {
    res.status(500).json({
      message: "Failed to fetch cart",
      error: error.message
    });
  }
});
*/
app.listen(3030 , ()=>{
    console.log("server is setrated")
})