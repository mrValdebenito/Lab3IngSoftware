import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import VistaCliente from './components/VistaCliente';
import VistaAdmin from './components/VistaAdmin';

const Inicio = () => (
  <div className="container text-center mt-5">
    <h1>Mueblería Los Muebles Hermanos S.A</h1>
    <p className="lead">Seleccione su perfil:</p>
    <div className="d-grid gap-3 col-6 mx-auto">
      <Link to="/cliente" className="btn btn-primary btn-lg">Soy Cliente (Comprar)</Link>
      <Link to="/admin" className="btn btn-dark btn-lg">Soy Gustavo (Gerente)</Link>
    </div>
  </div>
);

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Inicio />} />
        <Route path="/cliente" element={<VistaCliente />} />
        <Route path="/admin" element={<VistaAdmin />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;