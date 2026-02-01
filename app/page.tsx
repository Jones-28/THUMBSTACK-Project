import Feature from "../components/Feature";
import JoinSection from "../components/JoinSection";
import ProductsSection from "../components/ProductsSection";
import AboutSection from "../components/AboutSection";

export default function Home() {
  return (
    <>
      {/* HERO SECTION */}
      <section className="hero">
        <h1>By Europeans, for Europeans</h1>
        <p className="subtitle">
          Privacy and security that Europeans need, demand and expect.
          Without giving other nations control over our data.
        </p>

        <div className="features">
          <Feature title="No interference" description="No third-party interference" />
          <Feature title="1st cloud platform" description="To allow data control and ownership" />
          <Feature title="1st cloud infrastructure" description="To provide transparency over your data streams" />
          <Feature title="Dynamic infrastructure" description="Cloud, hybrid, or on-prem form" />
        </div>
      </section>

      

      {/* JOIN SECTION */}
      <JoinSection />
      
      {/* PRODUCTS SECTION */}
      <ProductsSection />
      {/* ABOUT / MISSION SECTION */}
      <AboutSection />
    
    </>
    
  );
}

