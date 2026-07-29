import "../styles/footer.css";

function Footer() {
  return (
    <footer className="footer">

      <div className="footer-brand">

        <h2>
          Tina's Nails
        </h2>

        <p>
          Beautiful nails, personalized care, and a relaxing salon experience.
        </p>

      </div>


      <div className="footer-links">

        <h3>
          Quick Links
        </h3>

        <a href="#">Home</a>
        <a href="#services">Services</a>
        <a href="#gallery">Gallery</a>
        <a href="#contact">Contact</a>

      </div>


      <div className="footer-social">

        <h3>
          Follow Us
        </h3>

        <p>
          Instagram
        </p>

        <p>
          Facebook
        </p>

        <p>
          TikTok
        </p>

      </div>


      <div className="footer-bottom">

        <p>
          © 2026 Tina's Nails. All rights reserved.
        </p>

      </div>

    </footer>
  );
}

export default Footer;