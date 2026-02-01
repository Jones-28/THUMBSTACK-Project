import ProductCard from "./ProductCard";

export default function ProductsSection() {
  return (
    <section className="products">
      <h2>Our products</h2>

      <div className="products-grid">
        <ProductCard
          primary
          titleSmall="Run safely."
          titleBold="Apura IaaS."
          description="Apura IaaS is our service allowing customers to develop applications on our secured data ownership focused platform."
        />

        <ProductCard
          titleSmall="Work privately."
          titleBold="Apura Workspace."
          description="Apura Workspace is our alternative for Google workspace or Microsoft Teams. Giving the tools to effectively communicate with your organization without compromising on security and privacy."
        />

        <ProductCard
          titleSmall="Share confidently."
          titleBold="Apura Socials."
          description="Is our introduction of social media applications that are essential to us these days."
        />
      </div>
    </section>
  );
}
