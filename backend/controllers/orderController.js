const Order = require('../models/Order')
const OrderItem = require('../models/OrderItem')
const Product = require('../models/Product')

const createOrder = async (req, res) => {

  try {

    const userId = req.user.id
    const { items, address, total } = req.body

    // 1. Create Order
    const order = await Order.create({
      UserId: userId,
      address,
      total,
      status: 'PENDING'
    })

    // 2. Create Order Items + reduce stock
    for (let item of items) {

      await OrderItem.create({
        OrderId: order.id,
        productId: item.id,
        quantity: item.qty,
        price: item.price
      })

      // reduce stock
      await Product.decrement(
        { stock: item.qty },
        { where: { id: item.id } }
      )

    }

    res.json({
      message: 'Order placed successfully',
      orderId: order.id
    })

  } catch (err) {
    console.log(err)
    res.status(500).json({ message: 'Order failed' })
  }

}

module.exports = { createOrder }