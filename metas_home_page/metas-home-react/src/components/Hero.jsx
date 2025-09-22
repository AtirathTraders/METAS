import Carousel from "./Carousel";

export default function Hero() {
  const scrollToSection = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };
  return (
    <section id="home" className="hero"> {/* Use hero class for styling */}
      <div className="hero-left"> {/* Use hero-left class for styling */}
        <div className="eyebrow">Indian Basmati • Non-Basmati • Organic</div> {/* Use eyebrow class */}
        <h2 className="title">Premium Rice Excellence Redefined</h2> {/* Use title class */}
        <p className="lead">Experience the finest selection of long-grain Basmati and specialty rice. APEDA-certified supply chain with global standards.</p> {/* Use lead class */}
        <div className="ctaRow"> {/* Use ctaRow class */}
          <button className="btn btn-primary" onClick={() => scrollToSection("products")}>
            Explore Products
          </button>
          <button className="btn btn-ghost" onClick={() => scrollToSection("pricing")}>
            View Pricing
          </button>
        </div>
      </div>
      <Carousel />
    </section>
  );
}
