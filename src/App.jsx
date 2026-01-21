import { useState } from "react";

function App() {
  const [numero, setNumero] = useState(1);
  const menu = [];

  function handlechange(e) {
    setNumero(Number(e.target.value));
  }

  for (let i = 1; i <= 10; i++) {
    menu.push(
      <option key={i} value={i}>
        {i}
      </option>
    );
  }

  return (
    <>
      <h2>Tabuada</h2>
      <select onChange={handlechange}>
        {menu}
      </select>
    </>
  );
}

export default App;
