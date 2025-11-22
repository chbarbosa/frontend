// frontend/src/App.js
import './App.css';
import ActiveGameCount from './ActiveGameCount';

function App() {
  return (
    <div className="App">
      <header className="App-header">
        <h1>Border Game Prototype</h1>
        <ActiveGameCount />
      </header>
    </div>
  );
}

export default App;