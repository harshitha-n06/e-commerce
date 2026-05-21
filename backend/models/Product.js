const { DataTypes } = require('sequelize')

const sequelize = require('../config/db')

const Product = sequelize.define('Product', {

  name: {
    type: DataTypes.STRING,
    allowNull: false
  },

  description: {
    type: DataTypes.TEXT
  },

  category: {
    type: DataTypes.STRING
  },

  price: {
    type: DataTypes.FLOAT
  },

  discount: {
    type: DataTypes.FLOAT,
    defaultValue: 0
  },

  images: {
    type: DataTypes.JSON
  },

  stock: {
    type: DataTypes.INTEGER,
    defaultValue: 0
  },

  rating: {
    type: DataTypes.FLOAT,
    defaultValue: 0
  }

})

module.exports = Product