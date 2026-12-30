const mongoose = require("mongoose");
const Product = require("../model/product");
mongoose.connect('mongodb+srv://sushilnirmalpatil007_db_user:dRxTQu11WQ5G3WJH@cluster0.rqxkfve.mongodb.net/')
  .then(() => console.log('Connected!'));

const products = [
  {
    name: "Nike Running Shoes",
    description: "Comfortable running shoes for daily use.",
    price: 3000,
    discount: 10,
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff",
    stock: 20
  },
  {
    name: "Smart Watch",
    description: "Smart watch with fitness tracking features.",
    price: 2500,
    discount: 5,
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30",
    stock: 15
  },
  {
    name: "Wireless Headphones",
    description: "Wireless headphones with clear sound.",
    price: 1800,
    discount: 10,
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e",
    stock: 25
  },
  {
    name: "Digital Camera",
    description: "Digital camera for high-quality photography.",
    price: 12000,
    discount: 15,
    image: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32",
    stock: 8
  },
  {
    name: "Laptop",
    description: "Powerful laptop for work and entertainment.",
    price: 55000,
    discount: 10,
    image: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853",
    stock: 10
  },
  {
    name: "Bluetooth Speaker",
    description: "Portable speaker with powerful sound.",
    price: 2200,
    discount: 5,
    image: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1",
    stock: 18
  },
  {
    name: "Sunglasses",
    description: "Stylish sunglasses with UV protection.",
    price: 1200,
    discount: 10,
    image: "https://images.unsplash.com/photo-1511499767150-a48a237f0083",
    stock: 30
  },
  {
    name: "Men's Wrist Watch",
    description: "Classic wrist watch for everyday wear.",
    price: 3500,
    discount: 15,
    image: "https://images.unsplash.com/photo-1524805444758-089113d48a6d",
    stock: 12
  },
  {
    name: "Backpack",
    description: "Spacious backpack for college and travel.",
    price: 1500,
    discount: 5,
    image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62",
    stock: 20
  },
  {
    name: "Gaming Mouse",
    description: "High precision mouse for gaming.",
    price: 900,
    discount: 10,
    image: "https://images.unsplash.com/photo-1527814050087-3793815479db",
    stock: 25
  },
  {
    name: "Mechanical Keyboard",
    description: "Mechanical keyboard for gaming and typing.",
    price: 2800,
    discount: 10,
    image: "https://images.unsplash.com/photo-1587829741301-dc798b83add3",
    stock: 14
  },
  {
    name: "Men's T-Shirt",
    description: "Comfortable cotton casual t-shirt.",
    price: 700,
    discount: 5,
    image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab",
    stock: 40
  },
  {
    name: "Women's Handbag",
    description: "Stylish handbag for everyday use.",
    price: 2200,
    discount: 10,
    image: "https://images.unsplash.com/photo-1584917865442-de89df76afd3",
    stock: 16
  },
  {
    name: "Running Shoes",
    description: "Lightweight shoes for sports and exercise.",
    price: 2600,
    discount: 10,
    image: "https://images.unsplash.com/photo-1460353581641-37baddab0fa2",
    stock: 22
  },
  {
    name: "Perfume",
    description: "Long-lasting fragrance for everyday use.",
    price: 1800,
    discount: 15,
    image: "https://images.unsplash.com/photo-1541643600914-78b084683601",
    stock: 20
  },
  {
    name: "Coffee Mug",
    description: "Ceramic coffee mug for hot beverages.",
    price: 350,
    discount: 0,
    image: "https://images.unsplash.com/photo-1514228742587-6b1558fcca3d",
    stock: 50
  },
  {
    name: "Office Chair",
    description: "Comfortable chair for office and home.",
    price: 6500,
    discount: 10,
    image: "https://images.unsplash.com/photo-1505843490701-5be5d1b7c4a4",
    stock: 7
  },
  {
    name: "Water Bottle",
    description: "Reusable water bottle for daily use.",
    price: 500,
    discount: 5,
    image: "https://images.unsplash.com/photo-1602143407151-7111542de6e8",
    stock: 35
  },
  {
    name: "Tablet",
    description: "Portable tablet for entertainment and productivity.",
    price: 18000,
    discount: 10,
    image: "https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0",
    stock: 9
  },
  {
    name: "Camera Backpack",
    description: "Protective backpack for carrying camera equipment.",
    price: 3200,
    discount: 10,
    image: "https://images.unsplash.com/photo-1622560480654-d96214fdc887",
    stock: 11
  }
];

async function add(params) {
  await Product.insertMany(products)
}
