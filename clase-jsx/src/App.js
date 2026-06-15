import './App.css';

function App() {

  const elemento = <h1>Hola Mundo</h1>;
  const miSuma = suma(7, 5);

  return (
    <div >
      <div className='center'>
        {elemento}
      </div>

      <div className='center'>
        {miSuma}
      </div>
    </div>
  );
}

function suma(a, b) {
  return a + b;
}

export default App;