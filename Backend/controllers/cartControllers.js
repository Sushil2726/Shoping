
const Cart = require("../model/cart");


const addCart = async (req, res) => {
    const { productId, quantity } = req.body;

    try {
        let cart = await Cart.findOne();
        if (!cart){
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
};



const deleteCart = async (req, res) => {
    try {
        const { productId } = req.params;

        const cart = await Cart.findOne();

        if (!cart) {
            return res.status(404).json({
                message: "Cart not found"
            });
        }

        cart.items = cart.items.filter(
            (item) => item.product.toString() !== productId
        );

        await cart.save();

        res.status(200).json({
            message: "Product removed successfully"
        });

    } catch (error) {
        res.status(500).json({
            message: "Failed to remove product",
            error: error.message
        });
    }
};



const calculateTotal = (items) => {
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



const getCart = async (req, res) => {
    try {
        const cart = await Cart.findOne().populate("items.product");

        if (!cart) {
            return res.status(200).json({
             
                items: [],
                subtotal: 0,
                discount: 0,
                finalAmount: 0
            });
        }

     
      

        const disctotal = calculateTotal(cart.items);

        res.status(200).json({
            message: "Cart fetched successfully",
            items: cart.items,
             subtotal: disctotal.subtotal,
    discount: disctotal.discount,
    finalAmount: disctotal.finalAmount
        });

    } catch (error) {
        res.status(500).json({
            message: "Failed to fetch cart",
            error: error.message
        });
    }
};


module.exports = {
    addCart,
    getCart,
    deleteCart
};
