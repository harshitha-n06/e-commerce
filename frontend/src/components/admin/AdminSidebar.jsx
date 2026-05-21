import { Link } from 'react-router-dom'

function AdminSidebar() {

  return (

    <div className="w-64 bg-black text-white min-h-screen p-6">

      <h1 className="text-3xl font-bold mb-10">

        Admin Panel

      </h1>

      <div className="flex flex-col gap-5">

        <Link to="/admin">
          Dashboard
        </Link>

        <Link to="/admin/products">
          Manage Products
        </Link>

        <Link to="/admin/add-product">
          Add Product
        </Link>

      </div>

    </div>

  )

}

export default AdminSidebar