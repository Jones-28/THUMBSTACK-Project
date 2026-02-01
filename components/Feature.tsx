export default function Feature({
  title,
  description,
}: {
  title: string;
  description: string;
}) {
  return (
    <div className="feature">
      <span className="line"></span>
      <h4>{title}</h4>
      <p>{description}</p>
    </div>
  );
}

