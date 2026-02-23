const Order = require('../../models/Order');
const Cart = require('../../models/Cart');
const Product = require('../../models/Product');

// -------------------------
// CREATE ORDER (NO PAYPAL)
// -------------------------
const createOrder = async (req, res) => {
	try {
		const {
			userId,
			cartItems,
			addressInfo,
			totalAmount,
			cartId,
			paymentMethod,
		} = req.body;
		if (!userId || !cartItems || cartItems.length === 0) {
			return res.status(400).json({
				success: false,
				message: 'Invalid order payload',
			});
		}

		// 1. Create Order
		const newOrder = new Order({
			userId,
			cartId,
			cartItems,
			addressInfo,
			totalAmount,
			paymentMethod: paymentMethod || 'direct',
			paymentStatus: 'paid',
			orderStatus: 'confirmed',
			orderDate: new Date(),
			orderUpdateDate: new Date(),
		});

		await newOrder.save();
		// after saving newOrder
		const io = req.app.get('io');
		if (io) {
			io.emit('order:new', {
				orderId: newOrder._id,
				userId,
				totalAmount,
				orderStatus: newOrder.orderStatus,
				createdAt: newOrder.orderDate,
				data: newOrder, // optional: include full order (be mindful of PII)
			});
		}
		// return;

		// 2. Update product stock
		for (let item of cartItems) {
			const product = await Product.findById(item.productId);

			if (!product) {
				return res.status(404).json({
					success: false,
					message: `Product not found: ${item.title}`,
				});
			}

			// if (product.totalStock < item.quantity) {
			//   return res.status(400).json({
			//     success: false,
			//     message: `Not enough stock for ${product.title}`,
			//   });
			// }

			// product.totalStock -= item.quantity;
			// await product.save();
		}

		// 3. Delete cart
		await Cart.findByIdAndDelete(cartId);

		return res.status(201).json({
			success: true,
			message: 'Order created successfully',
			orderId: newOrder._id,
			data: newOrder,
		});
	} catch (e) {
		console.log('Order error:', e);
		return res.status(500).json({
			success: false,
			message: 'Server error',
		});
	}
};

// -------------------------
// GET ALL ORDERS BY USER
// -------------------------
const getAllOrdersByUser = async (req, res) => {
	try {
		const { userId } = req.params;

		const orders = await Order.find({ userId });

		if (orders.length === 0) {
			return res.status(404).json({
				success: false,
				message: 'No orders found',
			});
		}

		return res.status(200).json({
			success: true,
			data: orders,
		});
	} catch (e) {
		console.log(e);
		res.status(500).json({ success: false, message: 'Server error' });
	}
};

// -------------------------
// GET ORDER DETAILS
// -------------------------
const getOrderDetails = async (req, res) => {
	try {
		const { id } = req.params;

		const order = await Order.findById(id);

		if (!order) {
			return res.status(404).json({
				success: false,
				message: 'Order not found',
			});
		}

		return res.status(200).json({
			success: true,
			data: order,
		});
	} catch (e) {
		console.log(e);
		res.status(500).json({
			success: false,
			message: 'Server error',
		});
	}
};

module.exports = {
	createOrder,
	getAllOrdersByUser,
	getOrderDetails,
};
