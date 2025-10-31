import React, { useState } from 'react';

function Count() {
  const [count, setCount] = useState(0);

  const increment = () => setCount(prev => prev + 1);
  const decrement = () => setCount(prev => prev - 1);
  const reset = () => setCount(0);

  return (
    <div style={{ textAlign: 'center', marginTop: '50px' }}>
      <h1>Compteur : {count}</h1>
      
      {count >= 10 && <p style={{ color: 'green' }}>✨ Bravo ! Tu as atteint {count} !</p>}
      {count <= -5 && <p style={{ color: 'red' }}>⚠️ Attention ! Valeur négative : {count}</p>}

      <div style={{ marginTop: '20px' }}>
        <button onClick={increment}>+ Incrémenter</button>
        <button onClick={decrement}>– Décrémenter</button>
        <button onClick={reset}>⟳ Réinitialiser</button>
      </div>
    </div>
  );
}

export default Count;
