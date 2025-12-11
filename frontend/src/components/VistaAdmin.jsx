import React, { useState, useEffect } from 'react';

const API_MUEBLES = 'http://localhost:8080/api/muebles';
const API_COTIZACIONES = 'http://localhost:8080/api/cotizaciones';

const VistaAdmin = () => {
  const [muebles, setMuebles] = useState([]);
  const [cotizaciones, setCotizaciones] = useState([]);
  
  const [form, setForm] = useState({
    nombreMueble: '', tipo: '', precioBase: '', stock: '', 
    estado: 'activo', tamaño: 'Mediano', material: ''
  });

  const cargarDatos = () => {
    fetch(API_MUEBLES).then(res => res.json()).then(setMuebles);
    fetch(API_COTIZACIONES).then(res => res.json()).then(setCotizaciones);
  };

  useEffect(() => { cargarDatos(); }, []);

  const confirmarVenta = (id) => {
    if(!window.confirm("¿Confirmar venta y descontar stock?")) return;

    fetch(`${API_COTIZACIONES}/confirmar/${id}`, { method: 'PATCH' })
      .then(async response => {
        if (response.ok) {
          alert("Venta confirmada exitosamente. Stock actualizado.");
          cargarDatos();
        } else if (response.status === 409) {
          const mensaje = await response.text();
          alert(`ERROR: ${mensaje}`);
        } else {
          alert("Error al procesar la venta.");
        }
      });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    fetch(API_MUEBLES, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(form)
    }).then(res => {
        if(res.ok) { alert("Mueble creado"); cargarDatos(); }
    });
  };

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  return (
    <div className="container mt-4 mb-5">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2>Panel de Gerencia (Gustavo)</h2>
        <a href="/" className="btn btn-secondary">Volver al Menú</a>
      </div>

      <div className="card shadow-sm mb-5 border-primary">
        <div className="card-header bg-primary text-white fw-bold">Gestión de Cotizaciones y Ventas</div>
        <div className="card-body">
          <table className="table table-striped">
            <thead>
              <tr>
                <th>ID</th>
                <th>Fecha</th>
                <th>Estado</th>
                <th>Acción</th>
              </tr>
            </thead>
            <tbody>
              {cotizaciones.map(c => (
                <tr key={c.idCotizacion}>
                  <td>{c.idCotizacion}</td>
                  <td>{new Date(c.fecha).toLocaleString()}</td>
                  <td>
                    <span className={`badge ${c.estado === 'Vendido' ? 'bg-success' : 'bg-warning text-dark'}`}>
                      {c.estado}
                    </span>
                  </td>
                  <td>
                    {c.estado === 'Cotizado' && (
                      <button 
                        onClick={() => confirmarVenta(c.idCotizacion)} 
                        className="btn btn-success btn-sm"
                      >
                        Confirmar Venta ($)
                      </button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="card mb-4">
        <div className="card-header bg-dark text-white">Inventario de Muebles</div>
        <div className="card-body">
            <form onSubmit={handleSubmit} className="row g-2">
                <div className="col-md-3"><input name="nombreMueble" placeholder="Nombre" className="form-control" onChange={handleChange} required/></div>
                <div className="col-md-2"><input name="tipo" placeholder="Tipo" className="form-control" onChange={handleChange} required/></div>
                <div className="col-md-2"><input name="precioBase" type="number" placeholder="Precio" className="form-control" onChange={handleChange} required/></div>
                <div className="col-md-2"><input name="stock" type="number" placeholder="Stock" className="form-control" onChange={handleChange} required/></div>
                <div className="col-md-2"><input name="material" placeholder="Material" className="form-control" onChange={handleChange} required/></div>
                <div className="col-md-1"><button className="btn btn-dark w-100">+</button></div>
            </form>
            
            <table className="table mt-3 table-sm">
                <thead><tr><th>Mueble</th><th>Stock</th><th>Estado</th></tr></thead>
                <tbody>
                    {muebles.map(m => (
                        <tr key={m.idMueble}>
                            <td>{m.nombreMueble}</td>
                            <td>{m.stock}</td>
                            <td>{m.estado}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
      </div>
    </div>
  );
};

export default VistaAdmin;