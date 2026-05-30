function Contact() {
  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Message sent successfully!");
  };

  return (
    <>
      <section className="page-banner">
        <div className="container">
          <h1>Contact Us</h1>
          <p>Find us near campus and stay connected</p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="grid-2">
            <div className="card">
              <h2 className="small-title">Contact Information</h2>
              <p><strong>Location:</strong> Near the University Campus</p>
              <p><strong>Phone:</strong> +961 70 123 456</p>
              <p><strong>Email:</strong> Maisonducafe@example.com</p>
              <p><strong>Opening Hours:</strong> 8:00 AM - 10:00 PM</p>
              <p><strong>Wi-Fi Name:</strong> Maisonducafe_WiFi</p>
              <p><strong>Wi-Fi Password:</strong> study2026</p>
            </div>

            <div className="card">
              <h2 className="small-title">Send a Message</h2>

              <form onSubmit={handleSubmit}>
                <label htmlFor="name">Name</label>
                <input type="text" id="name" placeholder="Your name" required />

                <label htmlFor="mail">Email</label>
                <input type="email" id="mail" placeholder="Your email" required />

                <label htmlFor="message">Message</label>
                <textarea id="message" placeholder="Write your message here..." required></textarea>

                <button type="submit" className="btn full-btn">Send Message</button>
              </form>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default Contact;