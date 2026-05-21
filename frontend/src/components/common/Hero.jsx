function Hero() {
  return (
    <section className="bg-black text-white">

      <div className="max-w-7xl mx-auto px-4 py-24 grid md:grid-cols-2 gap-10 items-center">

        <div>

          <h1 className="text-5xl md:text-6xl font-bold leading-tight">
            Discover The Latest Fashion
          </h1>

          <p className="mt-6 text-lg text-gray-300">
            Shop premium clothing, shoes, and accessories
            with modern styles and best prices.
          </p>

          <button className="mt-8 bg-white text-black px-8 py-3 rounded-lg font-semibold hover:bg-gray-200 transition">
            Shop Now
          </button>

        </div>

        <div>
          <img
            src="https://images.unsplash.com/photo-1441986300917-64674bd600d8"
            alt="fashion"
            className="rounded-2xl shadow-2xl"
          />
        </div>

      </div>

    </section>
  )
}

export default Hero