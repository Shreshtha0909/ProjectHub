function Categories() {
  const categories = [
    "Coding",
    "Graphic Design",
    "Video Editing",
    "Presentations",
  ];

  return (
    <section className="py-16 bg-gray-50">
      <div className="max-w-6xl mx-auto px-6">
        <h2 className="text-3xl font-bold text-center mb-8">
          Explore Categories
        </h2>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {categories.map((category, index) => (
            <div
              key={index}
              className="bg-blue-600 text-white rounded-xl p-6 text-center font-semibold shadow hover:bg-blue-700 transition"
            >
              {category}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Categories;