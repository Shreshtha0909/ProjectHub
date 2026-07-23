function ServiceCards() {
  const services = [
    {
      title: "Web Development",
      description: "Build websites and web applications.",
      price: "Starting ₹999",
    },
    {
      title: "Graphic Design",
      description: "Logos, posters, and social media designs.",
      price: "Starting ₹499",
    },
    {
      title: "Video Editing",
      description: "Reels, YouTube videos, and promotional edits.",
      price: "Starting ₹799",
    },
    {
      title: "PPT Presentations",
      description: "Professional presentations for projects.",
      price: "Starting ₹299",
    },
  ];

  return (
    <section className="py-16">
      <div className="max-w-6xl mx-auto px-6">

        <h2 className="text-3xl font-bold text-center mb-8">
          Popular Services
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          {services.map((service, index) => (
            <div
              key={index}
              className="bg-white rounded-xl p-6 shadow text-center"
            >
              <h3 className="text-xl font-bold">
                {service.title}
              </h3>

              <p className="mt-3 text-gray-600">
                {service.description}
              </p>

              <p className="mt-4 font-semibold text-blue-600">
                {service.price}
              </p>

              <button className="mt-4 bg-blue-600 text-white px-4 py-2 rounded-lg">
                Hire Now
              </button>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
}

export default ServiceCards;