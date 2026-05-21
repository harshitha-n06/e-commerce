const express = require('express')
const cors = require('cors')
require('dotenv').config()

const sequelize = require('./config/db')

require('./models/User')
require('./models/Product')

const authRoutes = require('./routes/authRoutes')
const testRoutes = require('./routes/testRoutes')
const productRoutes = require('./routes/productRoutes')

const app = express()
const orderRoutes = require('./routes/orderRoutes')

app.use('/api/orders', orderRoutes)

app.use(cors())
app.use(express.json())

app.use('/api/auth', authRoutes)
app.use('/api/test', testRoutes)
app.use('/api/products', productRoutes)

app.get('/', (req, res) => {
  res.send('API Running...')
})

sequelize.sync()
  .then(() => {
    console.log('MySQL Connected')
  })
  .catch(err => {
    console.log(err)
  })

const PORT = process.env.PORT || 8000

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`)
})