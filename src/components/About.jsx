import "../styles/about.css";

function About() {
  return (
    <section id="about" className="about">

      <div className="about-content">

        <span className="about-tag">
          About Our Studio
        </span>

        <h2>
          About Tina's Nails
        </h2>

        <p>
          At Tina's Nails, we believe beautiful nails are a form of
          self-expression. Our goal is to provide high-quality nail care
          in a relaxing and welcoming environment.
        </p>

        <p>
          From classic manicures to custom nail art, every service is
          designed with attention to detail and personalized care.
        </p>


        <div className="about-features">

          <div>
            <h3>10+</h3>
            <span>Years Experience</span>
          </div>

          <div>
            <h3>5000+</h3>
            <span>Happy Clients</span>
          </div>

          <div>
            <h3>100%</h3>
            <span>Quality Care</span>
          </div>

        </div>

      </div>


      <div className="about-image">

        <img
          src="https://images.unsplash.com/photo-1562322140-8baeececf3df?auto=format&fit=crop&w=1000&q=80"
          alt="Tina's Nails Salon"
        />

      </div>


    </section>
  );
}

export default About;