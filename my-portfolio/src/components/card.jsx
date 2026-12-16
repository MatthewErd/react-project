function Card() {
  const title = "Student";
  const description = "I am learning React.";
  const emoji = "💻";

  return (
    <div className="card">
      <div style={{ fontSize: "50px" }}>
        {emoji}
      </div>
      <h2>{title}</h2>
      <p>{description}</p>
    </div>
  );
}

export default Card;