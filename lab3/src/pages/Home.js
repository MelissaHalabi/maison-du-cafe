import { Link } from "react-router-dom";

function Home() {
  return (
    <>
      <section className="hero">
        <div className="container hero-content">
          <div>
            <h1>A Cozy Coffee Shop Built for Students</h1>
            <p>
              Welcome to Maison du cafe — a simple and quiet place for university students and teenagers.
              Enjoy affordable drinks, fast Wi-Fi, charging stations, and a peaceful study atmosphere.
            </p>
            <Link to="/booking" className="btn">Reserve a Table</Link>
            <Link to="/menu" className="btn btn-light">View Menu</Link>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <h2 className="section-title">Why Students Love Our Coffee Shop</h2>

          <div className="grid-3">
            <div className="card">
              <h3>Quiet Study Environment</h3>
              <p>Designed for concentration, reading, assignments, and group projects without loud distractions.</p>
            </div>

            <div className="card">
              <h3>Strong Wi-Fi</h3>
              <p>Reliable internet for online lectures, research, and studying with classmates.</p>
            </div>

            <div className="card">
              <h3>Affordable Drinks</h3>
              <p>Student-friendly prices so everyone can enjoy coffee, snacks, and study time comfortably.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="section alt-bg">
        <div className="container">
          <h2 className="section-title">Main Features</h2>

          <div className="grid-2">
            <div className="card">
              <h3>Study Tables</h3>
              <p>Single and group tables are available for students who need focus and comfort.</p>
            </div>

            <div className="card">
              <h3>Charging Stations</h3>
              <p>Many tables include power outlets for laptops, phones, and tablets.</p>
            </div>

            <div className="card">
              <h3>Simple Reservation</h3>
              <p>Students can reserve their table online before coming to the coffee shop.</p>
            </div>

            <div className="card">
              <h3>Teen-Friendly Design</h3>
              <p>The website is simple, responsive, and easy to use on both phone and laptop.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <h2 className="section-title">Popular Student Picks</h2>

          <div className="grid-3">
            <div className="card">
              <h3>Iced Coffee</h3>
              <p>Refreshing and budget-friendly. Perfect for long study sessions.</p>
            </div>

            <div className="card">
              <h3>Cappuccino</h3>
              <p>A classic choice loved by students during morning lectures and revision time.</p>
            </div>

            <div className="card">
              <h3>Chocolate Cookie</h3>
              <p>A sweet snack that goes well with coffee while studying with friends.</p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default Home;