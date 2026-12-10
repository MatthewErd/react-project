import './App.css'
import reactLogo from './assets/react.svg'
import About from './pages/About'

function App() {

  const yourName = "Matthew Erdenebat";
  const currentYear = 2026;
  const favoriteColor = "Blue";

  return (
    <div>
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

      <img src={reactLogo} alt="React logo" width="300" />

      <About />
    </div>
  );
}

export default App;