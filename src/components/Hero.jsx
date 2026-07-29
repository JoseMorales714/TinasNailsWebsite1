import "../styles/hero.css";

function Hero() {
  return (
    <section className="hero">

      <div className="hero-content">

        <span className="hero-tag">
          Luxury Nail Studio
        </span>

        <h1>
          Beautiful Nails.
          <br />
          Confidence That Shines.
        </h1>

        <p>
          Indulge in luxury manicures, relaxing pedicures, and
          custom nail artistry designed just for you.
        </p>

        <div className="hero-features">

          <span>✨ Premium Products</span>
          <span>✨ Custom Designs</span>
          <span>✨ Relaxing Atmosphere</span>

        </div>

      </div>


      <div className="hero-image">

        <img
          src="https://images.unsplash.com/photo-1604654894610-df63bc536371?auto=format&fit=crop&w=1200&q=80"
          alt="Luxury Nails"
        />

      </div>


    </section>
  );
}

export default Hero;