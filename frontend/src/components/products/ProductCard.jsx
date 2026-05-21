import { useCart } from '../../context/CartContext'

function ProductCard({ product }) {

  const { addToCart } = useCart()

  return (

    <div className="border rounded-2xl p-4 shadow hover:shadow-lg transition bg-white">

      <img
        src={product.images?.[0]}
        className="h-52 w-full object-cover rounded-xl"
      />

      <h2 className="mt-3 font-bold text-lg">
        {product.name}
      </h2>

      <p className="text-gray-500">
        {product.category}
      </p>

      <div className="flex justify-between mt-3">

        <p className="font-bold text-xl">
          ₹{product.price}
        </p>

        <span className="text-green-600">
          {product.rating} ★
        </span>

      </div>

      <button
        onClick={() => addToCart(product)}
        className="w-full mt-4 bg-black text-white py-2 rounded-lg"
      >

        Add to Cart

      </button>

    </div>

  )

}

export default ProductCard