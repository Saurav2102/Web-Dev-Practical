import { createContext, useContext } from 'react';

const MyContext = createContext();

function NestedChild() {
  const data = useContext(MyContext);
  return (
    <div style={{ background: '#f0f0f0', padding: '10px', marginTop: '10px' }}>
      <p>Data from Parent: <strong>{data}</strong></p>
    </div>
  );
}

export default function ContextDemo() {
  const secretMessage = "Hello!";

  return (
    <div style={{ border: '2px solid white', padding: '20px', margin: '10px' }}>
      <h2>ContextAPI</h2>
      <MyContext.Provider value={secretMessage}>
        <NestedChild />
      </MyContext.Provider>
    </div>
  );
}