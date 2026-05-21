const Order = require('./Order')
const OrderItem = require('./OrderItem')
const User = require('./User')

User.hasMany(Order)
Order.belongsTo(User)

Order.hasMany(OrderItem)
OrderItem.belongsTo(Order)