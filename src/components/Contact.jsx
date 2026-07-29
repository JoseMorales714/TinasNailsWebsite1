import "../styles/contact.css";

function Contact() {
  return (
    <section id="contact" className="contact">

      <div className="contact-content">

        <span className="contact-tag">
          Book Your Visit
        </span>

        <h2>
          Book Your Appointment
        </h2>

        <p>
          Ready for beautiful nails? Schedule your visit with
          Tina's Nails today.
        </p>


        <div className="contact-info">

          <div className="info-item">
            <h3>📍 Location</h3>
            <p>
              123 Beauty Street, Your City
            </p>
          </div>


          <div className="info-item">
            <h3>📞 Phone</h3>
            <p>
              (555) 123-4567
            </p>
          </div>


          <div className="info-item">
            <h3>🕒 Hours</h3>
            <p>
              Monday - Saturday: 9AM - 6PM
              <br />
              Sunday: Closed
            </p>
          </div>

        </div>


        <div className="booking-form">

          <h2>
            Request Appointment
          </h2>


          <input 
            type="text"
            placeholder="Your Name"
          />


          <input 
            type="email"
            placeholder="Email Address"
          />


          <input 
            type="tel"
            placeholder="Phone Number"
          />


          <select>

            <option>
              Select Service
            </option>

            <option>
              Gel Manicure
            </option>

            <option>
              Acrylic Full Set
            </option>

            <option>
              Deluxe Pedicure
            </option>

          </select>


          <button>
            Send Request
          </button>


        </div>

      </div>

    </section>
  );
}

export default Contact;