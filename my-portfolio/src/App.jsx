import './App.css'
import reactLogo from './assets/react.svg'
import About from './pages/About'
import Header from './components/Header'
import Card from './components/Card'

function App() {
  const yourName = "Matthew Erdenebat";
  const currentYear = 2026;
  const favoriteColor = "Blue";

  return (
    <div id="home">
      <Header />

      <h1>Hello, React!</h1>
      <h2>My name is {yourName}</h2>
      <p>I'm learning React in {currentYear}.</p>
      <p>This is my first React component!</p>

      <h2>Things I'm excited to build with React:</h2>

      <ul>
        <li>A soccer game</li>
        <li>A personal website</li>
        <li>A sports statistics tracker</li>
      </ul>

      <p>My favorite color is {favoriteColor}.</p>
      <img src={reactLogo} alt="React logo" width="80" />

      <div id="about">
        <About />
      </div>

      <h2 id="projects">My Projects</h2>

      <div className="card-container">
        <Card
          image={reactLogo}
          title="Soccer Game"
          description="A game where you can play soccer."
        />

        <Card
          image={reactLogo}
          title="Personal Website"
          description="A website about me and my interests."
        />

        <Card
          image={reactLogo}
          title="Sports Tracker"
          description="An app that tracks player statistics."
        />
      </div>
    </div>
  );
}

export default App;