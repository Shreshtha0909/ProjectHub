function Hero() {
  return (
    <section className="bg-blue-600 text-white py-20">
      <div className="max-w-6xl mx-auto px-6 text-center">

        <h1 className="text-5xl font-bold mb-6">
          Find Skilled Students
          <br />
          For Any Project
        </h1>

        <p className="text-xl mb-8">
          Hire talented students for coding, graphic design,
          video editing, presentations and much more.
        </p>

        <div className="flex justify-center gap-4">
          <input
            type="text"
            placeholder="Search skills..."
            className="px-5 py-3 rounded-lg text-black bg-white w-80 placeholder-blue-600 focus:outline-none"
          />

          <button className="bg-white text-blue-600 px-6 py-3 rounded-lg font-bold">
            Search
          </button>
        </div>

      </div>
    </section>
  );
}

export default Hero;