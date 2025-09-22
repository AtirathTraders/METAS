export default function About() {
  return (
    <section id="about"> {/* Removed px-6 py-20 as it's in global section style */}
      <h2 className="section-title">About Metas Agro</h2> {/* Use section-title class */}
      <div className="grid"> {/* Use grid class */}
        <div className="card">
          <h3 style={{ color: '#FFD600' }}>Who We Are</h3> {/* Inline style for specific color */}
          <p>
            Leading exporters of Indian Basmati and Non-Basmati rice, delivering
            premium quality to global markets with strict FSSAI and APEDA
            compliance.
          </p>
        </div>
        <div className="card">
          <h3 style={{ color: '#00ff0dff' }}>Our Standards</h3> {/* Inline style for specific color */}
          <p>
            ISO certified processes, state-of-the-art packaging, and reliable
            logistics ensuring on-time delivery worldwide.
          </p>
        </div>
        <div className="card">
          <h3 style={{ color: '#1976D2' }}>Global Reach</h3> {/* Inline style for specific color */}
          <p>
            Exporting to 30+ countries with customized packaging solutions and
            documentation support for seamless international trade.
          </p>
        </div>
      </div>
    </section>
  );
}
