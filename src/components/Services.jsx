import "../styles/services.css";

function Services() {

  const services = [
    {
      title: "Gel Manicure",
      description: "Long-lasting shine with a flawless finish.",
      price: "$45"
    },
    {
      title: "Acrylic Full Set",
      description: "Beautiful extensions customized to your style.",
      price: "$65"
    },
    {
      title: "Deluxe Pedicure",
      description: "Relaxing treatment with premium care.",
      price: "$55"
    },
    {
      title: "Custom Nail Art",
      description: "Unique designs created just for you.",
      price: "$15+"
    },
    {
      title: "Gel X Extensions",
      description: "Lightweight and natural-looking extensions.",
      price: "$75"
    },
    {
      title: "Builder Gel",
      description: "Strength and beauty for natural nails.",
      price: "$60"
    }
  ];


  return (
    <section id="services" className="services">

      <h2>
        Our Services
      </h2>

      <p className="services-intro">
        Professional nail care designed to make you feel confident and beautiful.
      </p>


      <div className="service-grid">

        {services.map((service, index) => (

          <div className="service-card" key={index}>

            <h3>
              {service.title}
            </h3>

            <p>
              {service.description}
            </p>

            <span>
              {service.price}
            </span>

          </div>

        ))}

      </div>

    </section>
  );
}


export default Services;