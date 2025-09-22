export default function Contact() {
  return (
    <section id="contact"> {/* Removed px-6 py-20 */}
      <h2 className="section-title">Contact Us</h2> {/* Use section-title class */}
      <div className="grid" style={{ gridTemplateColumns: '1fr 1fr' }}> {/* Inline style for 2 columns */}
        <div className="card">
          <h3 style={{ color: '#FFD600' }}>Get In Touch</h3>
          <p>
            Reach out to us for quotes, product information, or partnership
            opportunities.
          </p>
          <div style={{ marginTop: '20px' }}>
            <p><strong>Email:</strong> info@metasagro.com</p>
            <p><strong>Phone:</strong> +91 98765 43210</p>
            <p><strong>Address:</strong> Rice Export Zone, Mumbai, India</p>
          </div>
        </div>
        <div className="card">
          <h3 style={{ color: '#00f30cff' }}>Send Enquiry</h3>
          <form
            id="contactForm" // Added ID for potential JS interaction
            onSubmit={(e) => {
              e.preventDefault();
              alert("Thank you for your message! We will contact you soon.");
              e.target.reset(); // Reset form after submission
            }}
          >
            <div style={{ marginBottom: '15px' }}>
              <input
                type="text"
                placeholder="Your Name"
                required
                style={{ width: '100%', padding: '12px', borderRadius: '8px', border: '1px solid rgba(255,255,255,0.1)', background: 'rgba(255,255,255,0.05)', color: 'white' }}
              />
            </div>
            <div style={{ marginBottom: '15px' }}>
              <input
                type="email"
                placeholder="Your Email"
                required
                style={{ width: '100%', padding: '12px', borderRadius: '8px', border: '1px solid rgba(255,255,255,0.1)', background: 'rgba(255,255,255,0.05)', color: 'white' }}
              />
            </div>
            <div style={{ marginBottom: '15px' }}>
              <textarea
                placeholder="Your Message"
                rows="4"
                required
                style={{ width: '100%', padding: '12px', borderRadius: '8px', border: '1px solid rgba(255,255,255,0.1)', background: 'rgba(255,255,255,0.05)', color: 'white' }}
              ></textarea>
            </div>
            <button
              type="submit"
              className="btn btn-primary" // Use btn and btn-primary classes
            >
              Send Message
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
