import { useEffect, useState } from 'react'
import API from '../../services/api'
import ProductCard from './ProductCard'

function ProductGrid() {

  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchProducts()
  }, [])

  const fetchProducts = async () => {

    try {

      const res = await API.get('/products')

      //setProducts(res.data)
      //setProducts(res.data.products || res.data || [])
      const data = res.data
      setProducts(Array.isArray(data) ? data : [data])

    } catch (error) {
      console.log(error)
    }

    setLoading(false)
  }

  if (loading) {
    return (
      <div className="p-10 text-center">
        Loading products...
      </div>
    )
  }

  return (

    <div className="p-6">

      {/* EMPTY STATE */}
      {products.length === 0 ? (
        <p className="text-center text-gray-500">
          No products found
        </p>
      ) : (

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">

          {products.map(product => (
            <ProductCard
              key={product.id}
              product={product}
            />
          ))}

        </div>

      )}

    </div>

  )

}

export default ProductGrid