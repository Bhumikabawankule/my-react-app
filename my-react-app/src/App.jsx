import Navbar from "./Components/Navbar";
import Hero from "./Components/Hero";
import Destinations from "./Components/Destination";
import Footer from "./Components/Footer";
import "./App.css";

function App() {
  return (
    <>
      <Navbar />
      <Hero />
      <Destinations />

      <section className="about" id="about">
        <h2>Travel Beyond Boundaries</h2>
        <p>
          We help you discover amazing destinations
          and make every journey special.
        </p>
      </section>

      <Footer />
    </>
  );
}

export default App;





