
function Footer() {
  return (
    <footer className="footer" id="contact">

      <div className="footer-container">

        <div className="footer-about">
          <h2>Smart Tuition</h2>
          <p>
            Making tuition management simple,
            organized and efficient.
          </p>
        </div>

        <div className="footer-links">
          <h3>Quick Links</h3>
          <a href="#home">Home</a>
          <a href="#features">Features</a>
          <a href="#about">About Us</a>
        </div>

        <div className="footer-services">
          <h3>Our Services</h3>
          <a href="#features">Class Management</a>
          <a href="#features">Attendance Tracking</a>
          <a href="#features">Reports</a>
        </div>

        <div className="footer-contact">
          <h3>Contact Us</h3>
          <p>Email: info@example.com</p>
          <p>Phone: +94 XX XXX XXXX</p>
        </div>

      </div>

      <div className="footer-bottom">
        <p>
          © 2026 Smart Tuition Manager.
          All rights reserved.
        </p>
      </div>

    </footer>
  )
}

export default Footer
