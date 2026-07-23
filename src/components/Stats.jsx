function Stats() {
  const stats = [
    { number: "500+", title: "Students Registered" },
    { number: "1200+", title: "Projects Completed" },
    { number: "150+", title: "Freelancers" },
    { number: "4.9★", title: "Average Rating" },
  ];

  return (
    <section className="py-16 bg-white">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <div
              key={index}
              className="bg-blue-600 text-white rounded-xl p-6 text-center shadow-lg"
            >
              <h2 className="text-3xl font-bold">{stat.number}</h2>
              <p className="mt-2">{stat.title}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Stats;