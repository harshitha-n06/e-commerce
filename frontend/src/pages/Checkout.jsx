import { useCart } from '../context/CartContext'
import { useState } from 'react'
import API from '../services/api'
import { useNavigate } from 'react-router-dom'

function Checkout() {

  const { cart, getTotal, setCart } = useCart()
  const navigate = useNavigate()

  const [address, setAddress] = useState('')

  const placeOrder = async () => {

    if (!address) {
      alert("Enter address")
      return
    }

    try {

      const orderData = {

        items: cart,
        address,
        total: getTotal()

      }

      await API.post('/orders', orderData)

      alert("Order Placed Successfully!")

      setCart([])

      navigate('/')

    } catch (error) {
      console.log(error)
      alert("Order failed")
    }

  }

  return (

    <div className="p-10">

      <h1 className="text-3xl font-bold mb-6">
        Checkout
      </h1>

      <div className="grid md:grid-cols-2 gap-10">

        {/* LEFT - ADDRESS */}
        <div>

          <h2 className="text-xl font-semibold mb-3">
            Shipping Address
          </h2>

          <textarea
            className="w-full border p-4 rounded"
            rows="5"
            placeholder="Enter full address"
            value={address}
            onChange={(e) => setAddress(e.target.value)}
          />

        </div>

        {/* RIGHT - ORDER SUMMARY */}
        <div className="border p-6 rounded">

          <h2 className="text-xl font-bold mb-4">
            Order Summary
          </h2>

          <p>Total Items: {cart.length}</p>

          <p className="text-lg font-bold mt-2">
            Total: ₹{getTotal()}
          </p>

          <button
            onClick={placeOrder}
            className="w-full mt-5 bg-green-600 text-white py-2 rounded"
          >

            Place Order

          </button>

        </div>

      </div>

    </div>

  )

}

export default Checkout