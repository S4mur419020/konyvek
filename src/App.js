import './App.css';
import {useState} from "react";
import {KonyvLista} from "./adat";
import Konyvek from './components/Konyvek';
import Kosar from './components/Kosar';

function App() {
  const [kosarLista,setkosarLista]=useState([])
  function kosarba(adat){
    console.log(adat)
    const sl=[...kosarLista]
    sl.push(KonyvLista[adat])
    setkosarLista([...sl])
  }
  return (
    <div className="App">
      <header className="App-header">
        <h1>Könyvek</h1>
      </header>
      <section className="kosar"> 
    <Kosar lista={kosarLista}/>
      </section>
      <article>
        <Konyvek KonyvLista={KonyvLista} kosarbafv={kosarba}/>
      </article>
    </div>
  );
}

export default App;
