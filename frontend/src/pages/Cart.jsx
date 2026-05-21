import { useCart } from '../context/CartContext'
import { useNavigate } from 'react-router-dom'

function Cart() {

  const {
    cart,
    removeFromCart,
    increaseQty,
    decreaseQty,
    getTotal
  } = useCart()

  const navigate = useNavigate()

  return (

    <div className="p-6 md:p-10 bg-gray-50 min-h-screen">

      {/* HEADER */}
      <h1 className="text-3xl font-bold mb-6">
        Your Cart 🛒
      </h1>

      {/* EMPTY STATE */}
      {cart.length === 0 ? (
        <div className="text-center text-gray-500 mt-20">
          <p className="text-xl">Cart is empty</p>

          <button
            onClick={() => navigate('/')}
            className="mt-4 bg-black text-white px-6 py-2 rounded-lg"
          >
            Go Shopping
          </button>
        </div>
      ) : (

        <div className="grid md:grid-cols-3 gap-6">

          {/* LEFT - ITEMS */}
          <div className="md:col-span-2 space-y-4">

            {cart.map(item => (

              <div
                key={item.id}
                className="flex gap-4 border bg-white p-4 rounded-xl shadow-sm"
              >

                {/* IMAGE */}
                <img
                  src={item.images?.[0]}
                  alt={item.name}
                  className="w-24 h-24 object-cover rounded-lg"
                />

                {/* DETAILS */}
                <div className="flex-1">

                  <h2 className="font-semibold text-lg">
                    {item.name}
                  </h2>

                  <p className="text-gray-600">
                    ₹{item.price}
                  </p>

                  {/* QUANTITY CONTROLS */}
                  <div className="flex items-center gap-3 mt-3">

                    <button
                      onClick={() => decreaseQty(item.id)}
                      className="px-3 py-1 bg-gray-200 rounded"
                    >
                      -
                    </button>

                    <span className="font-medium">
                      {item.qty}
                    </span>

                    <button
                      onClick={() => increaseQty(item.id)}
                      className="px-3 py-1 bg-gray-200 rounded"
                    >
                      +
                    </button>

                  </div>

                  {/* REMOVE */}
                  <button
                    onClick={() => removeFromCart(item.id)}
                    className="text-red-500 mt-2 text-sm"
                  >
                    Remove
                  </button>

                </div>

              </div>

            ))}

          </div>

          {/* RIGHT - SUMMARY */}
          <div className="border bg-white p-6 rounded-xl shadow-md h-fit">

            <h2 className="text-xl font-bold mb-4">
              Order Summary
            </h2>

            <div className="flex justify-between mb-3">
              <span>Total Items</span>
              <span>{cart.length}</span>
            </div>

            <div className="flex justify-between mb-4 font-bold text-lg">
              <span>Total</span>
              <span>₹{getTotal()}</span>
            </div>

            {/* CHECKOUT BUTTON */}
            <button
              onClick={() => navigate('/checkout')}
              className="w-full bg-green-600 text-white py-2 rounded-lg hover:bg-green-700 transition"
            >
              Proceed to Checkout
            </button>

          </div>

        </div>

      )}

    </div>

  )
}

export default Cart