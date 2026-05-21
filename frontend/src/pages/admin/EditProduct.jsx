import { useEffect, useState } from 'react'

import { useParams, useNavigate } from 'react-router-dom'

import API from '../../services/api'

import AdminSidebar from '../../components/admin/AdminSidebar'

function EditProduct() {

  const { id } = useParams()

  const navigate = useNavigate()

  const [formData, setFormData] = useState({

    name: '',
    description: '',
    category: '',
    price: '',
    discount: '',
    images: '',
    stock: '',
    rating: ''

  })

  useEffect(() => {

    fetchProduct()

  }, [])

  const fetchProduct = async () => {

    try {

      const res = await API.get(`/products/${id}`)

      const product = res.data

      setFormData({

        name: product.name || '',
        description: product.description || '',
        category: product.category || '',
        price: product.price || '',
        discount: product.discount || '',
        images: product.images?.join(', ') || '',
        stock: product.stock || '',
        rating: product.rating || ''

      })

    }

    catch (error) {

      console.log(error)

    }

  }

  const handleChange = (e) => {

    setFormData({

      ...formData,
      [e.target.name]: e.target.value

    })

  }

  const handleSubmit = async (e) => {

    e.preventDefault()

    try {

      const updatedProduct = {

        ...formData,

        images: formData.images
          .split(',')
          .map(img => img.trim())

      }

      await API.put(
        `/products/${id}`,
        updatedProduct
      )

      alert('Product Updated Successfully')

      navigate('/admin/products')

    }

    catch (error) {

      console.log(error)

      alert('Update Failed')

    }

  }

  return (

    <div className="flex">

      <AdminSidebar />

      <div className="flex-1 p-10 bg-gray-100 min-h-screen">

        <h1 className="text-4xl font-bold mb-10">

          Edit Product

        </h1>

        <form
          onSubmit={handleSubmit}
          className="bg-white p-8 rounded-2xl shadow max-w-2xl space-y-5"
        >

          <input
            type="text"
            name="name"
            placeholder="Product Name"
            value={formData.name}
            onChange={handleChange}
            className="w-full border p-4 rounded-lg"
          />

          <textarea
            name="description"
            placeholder="Description"
            value={formData.description}
            onChange={handleChange}
            className="w-full border p-4 rounded-lg"
          />

          <input
            type="text"
            name="category"
            placeholder="Category"
            value={formData.category}
            onChange={handleChange}
            className="w-full border p-4 rounded-lg"
          />

          <input
            type="number"
            name="price"
            placeholder="Price"
            value={formData.price}
            onChange={handleChange}
            className="w-full border p-4 rounded-lg"
          />

          <input
            type="number"
            name="discount"
            placeholder="Discount"
            value={formData.discount}
            onChange={handleChange}
            className="w-full border p-4 rounded-lg"
          />

          <textarea
            name="images"
            placeholder="Images"
            value={formData.images}
            onChange={handleChange}
            className="w-full border p-4 rounded-lg h-32"
          />

          <input
            type="number"
            name="stock"
            placeholder="Stock"
            value={formData.stock}
            onChange={handleChange}
            className="w-full border p-4 rounded-lg"
          />

          <input
            type="number"
            name="rating"
            placeholder="Rating"
            value={formData.rating}
            onChange={handleChange}
            className="w-full border p-4 rounded-lg"
          />

          <button className="w-full bg-black text-white py-4 rounded-lg">

            Update Product

          </button>

        </form>

      </div>

    </div>

  )

}

export default EditProduct