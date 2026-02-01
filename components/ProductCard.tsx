type ProductCardProps = {
  titleSmall: string;
  titleBold: string;
  description: string;
  primary?: boolean;
};

export default function ProductCard({
  titleSmall,
  titleBold,
  description,
  primary = false,
}: ProductCardProps) {
  return (
    <div className={`product-card ${primary ? "primary" : ""}`}>
      <h4>{titleSmall}</h4>
      <h3>{titleBold}</h3>
      <p>{description}</p>
      <div className="card-actions">
        <button className="read-more">Read more →</button>
        {primary && <button className="demo-btn">Book a demo</button>}
      </div>
    </div>
  );
}
