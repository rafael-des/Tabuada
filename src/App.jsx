import React, { useState } from "react";

function App() {
  const [numero, setNumero] = useState(1);

  const menu = [];
  for (let i = 1; i <= 10; i++) {
    menu.push(
      <option key={i} value={i}>
        {i}
      </option>
    );
  }

  function handleChange(e) {
    const valorSelecionado = Number(e.target.value);
    setNumero(valorSelecionado);
  }

  const linhas = [];
  for (let i = 1; i <= 10; i++) {
    linhas.push(
      <tr key={i}>
        <td>{numero} x {i} = {numero * i}</td>
      </tr>
    );
  }

  return (
    <div>
      <h2>Tabuada</h2>

      <select value={numero} onChange={handleChange}>
        {menu}
      </select>

      <p>Número selecionado: {numero}</p>

      <table border="1">
        <tbody>{linhas}</tbody>
      </table>
    </div>
  );
}

export default App;