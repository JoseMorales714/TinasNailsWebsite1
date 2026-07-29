import "../styles/testimonials.css";

function Testimonials() {

  const reviews = [
    {
      name: "Sarah M.",
      text: "Tina always does an amazing job! My nails last for weeks and the designs are beautiful.",
      rating: "★★★★★"
    },
    {
      name: "Jessica R.",
      text: "The salon is relaxing, clean, and professional. Best manicure experience I've had.",
      rating: "★★★★★"
    },
    {
      name: "Emily T.",
      text: "I love the attention to detail. Tina creates exactly what I imagine every time.",
      rating: "★★★★★"
    }
  ];


  return (
    <section className="testimonials">

      <h2>
        What Our Clients Say
      </h2>

      <p className="testimonial-intro">
        See why our clients keep coming back.
      </p>


      <div className="testimonial-grid">

        {reviews.map((review, index) => (

          <div className="testimonial-card" key={index}>

            <div className="stars">
              {review.rating}
            </div>

            <p>
              "{review.text}"
            </p>

            <h3>
              {review.name}
            </h3>

          </div>

        ))}

      </div>

    </section>
  );
}

export default Testimonials;