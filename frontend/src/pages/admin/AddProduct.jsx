import { useState } from 'react'

import API from '../../services/api'

import AdminSidebar from '../../components/admin/AdminSidebar'

function AddProduct() {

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

  const handleChange = (e) => {

    setFormData({

      ...formData,
      [e.target.name]: e.target.value

    })

  }

  const handleSubmit = async (e) => {

    e.preventDefault()

    try {

      const productData = {

        ...formData,

        images: formData.images
          .split(',')
          .map(img => img.trim())

      }

      await API.post(
        '/products',
        productData
      )

      alert('Product Added Successfully')

      setFormData({

        name: '',
        description: '',
        category: '',
        price: '',
        discount: '',
        images: '',
        stock: '',
        rating: ''

      })

    }

    catch (error) {

      console.log(error)

      alert('Failed to add product')

    }

  }

  return (

    <div className="flex">

      <AdminSidebar />

      <div className="flex-1 p-10 bg-gray-100 min-h-screen">

        <h1 className="text-4xl font-bold mb-10">

          Add Product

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
            placeholder="Paste image URLs separated by commas"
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

          <button className="w-full bg-black text-white py-4 rounded-lg hover:bg-gray-800 transition">

            Add Product

          </button>

        </form>

      </div>

    </div>

  )

}

export default AddProduct