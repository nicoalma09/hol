import { useState, useEffect } from "react";
import "./App.css";

function App() {
  const [busqueda, setBusqueda] = useState("");
  const [cocteles, setCocteles] = useState([]);

  useEffect(() => {
    if (busqueda === "") return;

    fetch(`https://www.thecocktaildb.com/api/json/v1/1/search.php?s=${busqueda}`)
      .then((res) => res.json())
      .then((data) => setCocteles(data.drinks || []))
      .catch(() => setCocteles([]));
  }, [busqueda]);

  const handleChange = (e) => {
    setBusqueda(e.target.value);
  };

  return (
    <div className="App">
      <h1>Catálogo de Cócteles</h1>

      <input
        type="text"
        placeholder="Buscar cóctel..."
        value={busqueda}
        onChange={handleChange}
      />

      {cocteles.length === 0 ? (
        <p>No se encontraron cócteles.</p>
      ) : (
        <div className="cocktail-list">
          {cocteles.map((drink) => (
            <div key={drink.idDrink} className="cocktail-card">
              <h2>{drink.strDrink}</h2>
              <img src={drink.strDrinkThumb} alt={drink.strDrink} />
              <p>Tipo de vaso: {drink.strGlass}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default App;
