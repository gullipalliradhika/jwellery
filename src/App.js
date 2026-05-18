import logo from './tanishq.jpg';
import './App.css';

function App() {
  return (
    <div className="App">
      <header className="App-header">

        <img src={logo} className="App-logo" alt="Jewellery Logo" />

        <h1>Welcome to TANISHQ Jewellery</h1>

        <p>
          Luxury Jewellery Collection
        </p>

        <a
          className="App-link"
          href="https://www.tanishq.co.in/"
          target="_blank"
          rel="noopener noreferrer"
        >
          Explore Our Jewellery Collection
        </a>

      </header>
    </div>
  );
}

export default App;
