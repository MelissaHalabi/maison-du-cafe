function Booking() {
  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Reservation submitted successfully!");
  };

  return (
    <>
      <section className="page-banner">
        <div className="container">
          <h1>Book a Study Table</h1>
          <p>Reserve your place before you arrive</p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="form-box">
            <form onSubmit={handleSubmit}>
              <label htmlFor="fullname">Full Name</label>
              <input type="text" id="fullname" placeholder="Enter your full name" required />

              <label htmlFor="email">Email Address</label>
              <input type="email" id="email" placeholder="Enter your email" required />

              <label htmlFor="phone">Phone Number</label>
              <input type="tel" id="phone" placeholder="Enter your phone number" required />

              <label htmlFor="table">Table Type</label>
              <select id="table" required>
                <option value="">Choose table type</option>
                <option>Single Study Table</option>
                <option>Group Table</option>
                <option>Window Table</option>
                <option>Charging Station Table</option>
              </select>

              <label htmlFor="people">Number of People</label>
              <select id="people" required>
                <option value="">Choose number of people</option>
                <option>1 Person</option>
                <option>2 People</option>
                <option>3 People</option>
                <option>4 People</option>
              </select>

              <label htmlFor="date">Reservation Date</label>
              <input type="date" id="date" required />

              <label htmlFor="time">Reservation Time</label>
              <input type="time" id="time" required />

              <label htmlFor="notes">Notes</label>
              <textarea id="notes" placeholder="Any special request?"></textarea>

              <button type="submit" className="btn full-btn">Submit Reservation</button>
            </form>
          </div>
        </div>
      </section>

      <section className="section alt-bg">
        <div className="container">
          <h2 className="section-title">Reservation Tips</h2>

          <div className="grid-3">
            <div className="card">
              <h3>Come Early</h3>
              <p>Morning hours are quieter and ideal for focus and reading.</p>
            </div>

            <div className="card">
              <h3>Group Study</h3>
              <p>Reserve group tables early if you plan to study with friends.</p>
            </div>

            <div className="card">
              <h3>Bring Your Laptop</h3>
              <p>Choose a charging station table if you need power access.</p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default Booking;