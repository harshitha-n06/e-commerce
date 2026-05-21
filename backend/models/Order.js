const { DataTypes } = require('sequelize')
const sequelize = require('../config/db')

const Order = sequelize.define('Order', {

  id: {
    type: DataTypes.INTEGER,
    autoIncrement: true,
    primaryKey: true
  },

  total: {
    type: DataTypes.FLOAT,
    allowNull: false
  },

  address: {
    type: DataTypes.TEXT,
    allowNull: false
  },

  status: {
    type: DataTypes.STRING,
    defaultValue: 'PENDING'
  }

})

module.exports = Order