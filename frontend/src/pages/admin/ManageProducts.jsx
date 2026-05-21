import { useEffect, useState } from 'react'

import API from '../../services/api'
import AdminSidebar from '../../components/admin/AdminSidebar'

function ManageProducts() {

  const [products, setProducts] = useState([])

  useEffect(() => {
    fetchProducts()
  }, [])

  const fetchProducts = async () => {

    try {

      const res = await API.get('/products')
      setProducts(res.data)

    } catch (error) {
      console.log(error)
    }

  }

  const deleteProduct = async (id) => {

    try {

      await API.delete(`/products/${id}`)
      fetchProducts()

    } catch (error) {
      console.log(error)
    }

  }

  return (

    <div className="flex">

      {/* Sidebar */}
      <AdminSidebar />

      {/* Main Content */}
      <div className="flex-1 p-10 bg-gray-100 min-h-screen">

        <h1 className="text-4xl font-bold mb-10">
          Manage Products
        </h1>

        <div className="bg-white rounded-2xl shadow overflow-hidden">

          <table className="w-full">

            <thead className="bg-black text-white">

              <tr>

                <th className="p-4 text-left">Image</th>
                <th className="p-4 text-left">Name</th>
                <th className="p-4 text-left">Price</th>
                <th className="p-4 text-left">Stock</th>
                <th className="p-4 text-left">Actions</th>

              </tr>

            </thead>

            <tbody>

              {products.map((product) => (

                <tr key={product.id} className="border-b">

                  {/* Image */}
                  <td className="p-4">

                    <img
                      src={product.images?.[0]}
                      alt={product.name}
                      className="w-20 h-20 object-cover rounded"
                    />

                  </td>

                  {/* Name */}
                  <td className="p-4">
                    {product.name}
                  </td>

                  {/* Price */}
                  <td className="p-4">
                    ₹{product.price}
                  </td>

                  {/* Stock */}
                  <td className="p-4">
                    {product.stock}
                  </td>

                  {/* Actions */}
                  <td className="p-4">

                    <div className="flex gap-3">

                      {/* Edit Button */}
                      <button
                        onClick={() =>
                          window.location.href = `/admin/edit-product/${product.id}`
                        }
                        className="bg-blue-500 text-white px-4 py-2 rounded-lg"
                      >
                        Edit
                      </button>

                      {/* Delete Button */}
                      <button
                        onClick={() => deleteProduct(product.id)}
                        className="bg-red-500 text-white px-4 py-2 rounded-lg"
                      >
                        Delete
                      </button>

                    </div>

                  </td>

                </tr>

              ))}

            </tbody>

          </table>

        </div>

      </div>

    </div>

  )

}

export default ManageProducts