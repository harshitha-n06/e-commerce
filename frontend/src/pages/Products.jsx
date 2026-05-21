import Navbar from '../components/layout/Navbar'
import ProductGrid from '../components/products/ProductGrid'
import Footer from '../components/layout/Footer'

function Products() {
  return (
    <>
      <Navbar />

      <div className="max-w-7xl mx-auto px-4 pt-10">

        <h1 className="text-5xl font-bold mb-10">
          All Products
        </h1>

      </div>

      <ProductGrid />

      <Footer />
    </>
  )
}

export default Products