import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Stats from "./components/Stats";
import Categories from "./components/Categories";
import ServiceCards from "./components/ServiceCards";
import About from "./components/About";
import Login from "./components/Login";
import CTA from "./components/CTA";
import Footer from "./components/Footer";

function App() {
  return (
    <>
      <Navbar />
      <Hero />
      <Stats />
      <Categories />
      <ServiceCards />
      <About />
      <Login />
      <CTA />
      <Footer />
    </>
  );
}

export default App;