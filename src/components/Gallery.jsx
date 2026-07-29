import "../styles/gallery.css";

function Gallery() {

  const images = [
    {
      url: "https://images.unsplash.com/photo-1610992015732-2449b76344bc?auto=format&fit=crop&w=600&q=80",
      title: "Elegant Pink Nails"
    },
    {
      url: "https://images.unsplash.com/photo-1604654894610-df63bc536371?auto=format&fit=crop&w=600&q=80",
      title: "Luxury Gel Nails"
    },
    {
      url: "https://images.unsplash.com/photo-1610992015732-2449b76344bc?auto=format&fit=crop&w=600&q=80",
      title: "Custom Nail Art"
    },
    {
      url: "https://images.unsplash.com/photo-1632345031435-8727f6897d53?auto=format&fit=crop&w=600&q=80",
      title: "Modern Designs"
    },
    {
      url: "https://images.unsplash.com/photo-1610992015732-2449b76344bc?auto=format&fit=crop&w=600&q=80",
      title: "Classic Style"
    },
    {
      url: "https://images.unsplash.com/photo-1519014816548-bf5fe059798b?auto=format&fit=crop&w=600&q=80",
      title: "Beautiful Finish"
    }
  ];


  return (
    <section id="gallery" className="gallery">

      <h2>
        Our Work
      </h2>

      <p>
        Browse some of our favorite nail designs.
      </p>


      <div className="gallery-grid">

        {images.map((image, index) => (

          <div className="gallery-card" key={index}>

            <img
              src={image.url}
              alt={image.title}
            />

            <div className="overlay">
              {image.title}
            </div>

          </div>

        ))}

      </div>

    </section>
  );
}

export default Gallery;