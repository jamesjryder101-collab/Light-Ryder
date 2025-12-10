import './App.css';

function App() {
  return (
    <div className="App">
      <header className="App-header">
        <img src="Light Ryder.PNG" className="App-logo" alt="logo" />
        
        <p>Light Ryder</p>

        <p className="small">
          Lighting up churches can transform familiar buildings into beautiful landmarks.
          Whether it’s for a holiday, a community event, or a moment of remembrance,
          gentle lighting highlights the architecture and creates a warm, welcoming atmosphere.
          It helps bring people together, makes the space feel special, and reminds everyone
          of the role the church plays in the community.
        </p>

        {/* links stacked on top of each other */}
        <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
          <a
            className="App-link"
            href="https://jubilant-goldfish-g4vjg6j95vw9fw975-3000.app.github.dev/"
            target="_blank"
            rel="noopener noreferrer"
          >
            Services 
          </a>

          <a
            className="App-link"
            href="https://jubilant-goldfish-g4vjg6j95vw9fw975-3000.app.github.dev/"
            target="_blank"
            rel="noopener noreferrer"
          >
            Contact us
          </a>
        </div>
      </header>
    </div>
  );
}

export default App;

<coler></coler>
