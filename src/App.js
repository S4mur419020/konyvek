import './App.css';
import { useContext } from "react";

import Konyvek from './components/Konyvek';
import Kosar from './components/Kosar';
import { KosarContext } from './contexts/kosarContexts';

function App() {
  const {kosarLista,KonyvLista}=useContext(KosarContext)
  return (
    <div className="App">
      <header className="App-header">
        <h1>Könyvek</h1>
      </header>
      <section className="kosar"> 
    <Kosar lista={kosarLista}/>
      </section>
      <article>
        <Konyvek KonyvLista={KonyvLista}/>
      </article>
    </div>
  );
}

export default App;
