export default function AboutSection() {
  return (
    <section className="about">
      <div className="about-container">
        <div className="about-text">
          <span className="about-label">About us</span>
          <h1>
            By Europeans,<br />for Europeans
          </h1>
          <p>
            Our vision is to empower governments, organizations and individuals
            with control and independence in the online realm.
          </p>

          <button className="about-btn">
            Read more about us →
          </button>
        </div>

        <div className="about-visual">
          {/* Replace with your SVG or image */}
          <img src="/europe-stars.svg" alt="Europe map with stars" />
        </div>
      </div>
    </section>
  );
}
