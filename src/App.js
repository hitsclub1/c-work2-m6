import { useEffect, useState } from "react";

function App() {
  const [characters, setCharacters] = useState([]);

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/posts")
      .then((response) => response.json())
      .then((data) => setCharacters(data));
  }, []);

  return (
    <div className="App">
      <h1 style={{ textAlign: "center" }}>Characters</h1>
      <ul style={{ padding: "0", listStyle: "none", justifyContent: "center", display: "flex", flexWrap: "wrap",
        width: "900px", margin: "0 auto", gap: "5px", 
       }}>
        {characters.map((character) => (
          <li key={character.id}>{character.title}</li>
        ))}
      </ul>
  </div>

  );
}

export default App;