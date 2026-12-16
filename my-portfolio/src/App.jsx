import './App.css'
import Header from './components/Header'
import Footer from './components/Footer'
import Food from './components/Food'
import Card from './components/Card'
import AboutMeCard from './components/AboutMeCard'
import InterestCard from './components/InterestCard'

function App() {
  return (
    <div id="home">
      <Header />

      <Food />

      <Card />
      <Card />
      <Card />

      <br />

      <AboutMeCard />
      <InterestCard />

      <Footer />
    </div>
  );
}

export default App;