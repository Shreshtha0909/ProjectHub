function About() {
  return (
    <section id="about" className="py-16 bg-gray-50">
      <div className="max-w-4xl mx-auto px-6 text-center">
        <h2 className="text-3xl font-bold mb-6">About ProjectHub</h2>

        <p className="text-gray-700 text-lg mb-4">
          ProjectHub is a student-focused freelancing marketplace, built on
          the same idea that makes platforms like Fiverr work so well:
          anyone with a skill can offer it as a service, and anyone who
          needs that skill can find and hire it in minutes.
        </p>

        <p className="text-gray-700 text-lg mb-4">
          Instead of connecting freelancers with businesses worldwide,
          ProjectHub keeps things closer to home — connecting students
          who need help with coding assignments, graphic design, video
          editing, or presentations with fellow students who are skilled
          in exactly those areas.
        </p>

        <p className="text-gray-700 text-lg">
          Just like Fiverr's gig-based model, students list their
          services with clear pricing, buyers browse and hire directly,
          and ratings build trust over time. It's freelancing, scaled
          down to campus life.
        </p>
      </div>
    </section>
  );
}

export default About;