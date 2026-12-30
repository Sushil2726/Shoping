const express = require("express");
const router = express.Router();

const {
  addCart,
 getCart,
 deleteCart
} = require("../controllers/cartControllers");


router.post("/", addCart);


router.get("/", getCart);


router.delete("/:productId", deleteCart);

module.exports = router;