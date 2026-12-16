function AboutMeCard() {
  const name = "Matthew Erdenebat";
  const emoji = "👨‍💻";
  const bio = "I am a senior at Oakland Tech.";
  const funFact = "I speak English and Mongolian.";

  return (
    <div className="card" id="about">
      <div style={{ fontSize: "50px" }}>
        {emoji}
      </div>
      <h2>{name}</h2>
      <p>{bio}</p>
      <p>Fun Fact: {funFact}</p>
    </div>
  );
}

export default AboutMeCard;