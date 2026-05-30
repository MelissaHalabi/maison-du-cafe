function About() {
  return (
    <>
      <section className="page-banner">
        <div className="container">
          <h1>About Us</h1>
          <p>Learn more about our idea and mission</p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="card">
            <h2 className="small-title">Who We Are</h2>
            <p>
              Maison du cafe is a student-focused coffee shop concept created for university students and teenagers.
              The goal is to provide a calm environment where students can study, meet friends, and enjoy affordable drinks.
            </p>
          </div>
        </div>
      </section>

      <section className="section alt-bg">
        <div className="container">
          <h2 className="section-title">Our Mission</h2>

          <div className="grid-3">
            <div className="card">
              <h3>Support Students</h3>
              <p>We want students to have a comfortable place that supports learning and productivity.</p>
            </div>

            <div className="card">
              <h3>Create Comfort</h3>
              <p>A warm design, quiet atmosphere, and simple services make the experience better.</p>
            </div>

            <div className="card">
              <h3>Keep Prices Low</h3>
              <p>Affordable menu options help students enjoy the space without spending too much money.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <h2 className="section-title">Why This Website Is Useful</h2>

          <div className="grid-2">
            <div className="card">
              <h3>Clear Navigation</h3>
              <p>Users can move easily between home, menu, booking, about, and contact pages.</p>
            </div>

            <div className="card">
              <h3>Responsive Design</h3>
              <p>The layout adjusts well on laptops, tablets, and mobile phones.</p>
            </div>

            <div className="card">
              <h3>Practical Information</h3>
              <p>Students can quickly find prices, services, reservation form, and location details.</p>
            </div>

            <div className="card">
              <h3>Simple Interface</h3>
              <p>The website is beginner-friendly and easy to understand for all users.</p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default About;