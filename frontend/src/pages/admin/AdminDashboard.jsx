import AdminSidebar from '../../components/admin/AdminSidebar'

function AdminDashboard() {

  return (

    <div className="flex">

      <AdminSidebar />

      <div className="flex-1 p-10 bg-gray-100 min-h-screen">

        <h1 className="text-4xl font-bold mb-10">

          Dashboard Overview

        </h1>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">

          <div className="bg-white p-6 rounded-2xl shadow">

            <h2>Total Products</h2>

            <p className="text-3xl font-bold mt-3">
              12
            </p>

          </div>

          <div className="bg-white p-6 rounded-2xl shadow">

            <h2>Total Orders</h2>

            <p className="text-3xl font-bold mt-3">
              25
            </p>

          </div>

          <div className="bg-white p-6 rounded-2xl shadow">

            <h2>Revenue</h2>

            <p className="text-3xl font-bold mt-3">
              ₹45K
            </p>

          </div>

          <div className="bg-white p-6 rounded-2xl shadow">

            <h2>Users</h2>

            <p className="text-3xl font-bold mt-3">
              18
            </p>

          </div>

        </div>

      </div>

    </div>

  )

}

export default AdminDashboard