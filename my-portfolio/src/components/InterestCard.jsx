function InterestCard() {
  const hobby = "Soccer";
  const emoji = "⚽";
  const description = "I play left back and enjoy competing with my team.";
  const rating = 10;

  return (
    <div className="card" id="interests">
      <div style={{ fontSize: "50px" }}>
        {emoji}
      </div>
      <h2>{hobby}</h2>
      <p>{description}</p>
      <p>Rating: {rating}/10</p>
    </div>
  );
}

export default InterestCard;