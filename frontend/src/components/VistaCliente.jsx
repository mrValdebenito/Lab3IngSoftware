import React, { useState, useEffect } from 'react';

const API_MUEBLES = 'http://localhost:8080/api/muebles';
const API_COTIZACIONES = 'http://localhost:8080/api/cotizaciones';

const VistaCliente = () => {
  const [muebles, setMuebles] = useState([]);

  useEffect(() => {
    fetch(API_MUEBLES)
      .then(res => res.json())
      .then(data => setMuebles(data.filter(m => m.estado === 'activo')))
      .catch(err => console.error(err));
  }, []);

  const handleCotizar = (mueble) => {
    const cantidadStr = prompt(`¿Cuántos "${mueble.nombreMueble}" deseas cotizar?`, "1");
    if (!cantidadStr) return;

    const cantidad = parseInt(cantidadStr);
    if (isNaN(cantidad) || cantidad <= 0) {
      alert("Por favor ingresa una cantidad válida.");
      return;
    }

    const nuevaCotizacion = {
      estado: "Cotizado",
      detalles: [
        {
          mueble: { idMueble: mueble.idMueble },
          cantidad: cantidad,
          precioUnitarioFinal: mueble.precioBase
        }
      ]
    };

    fetch(API_COTIZACIONES, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(nuevaCotizacion)
    })
    .then(response => {
      if (response.ok) {
        alert("¡Cotización enviada exitosamente! El gerente revisará tu solicitud.");
      } else {
        alert("Error al enviar la cotización.");
      }
    })
    .catch(err => console.error("Error:", err));
  };

  return (
    <div className="container mt-5">
      <h1 className="mb-4">Catálogo de Muebles 🛒</h1>
      <a href="/" className="btn btn-secondary mb-3">← Volver al Menú</a>
      
      <div className="row">
        {muebles.map(mueble => (
          <div key={mueble.idMueble} className="col-md-4 mb-4">
            <div className="card shadow-sm h-100">
              <div className="card-body d-flex flex-column">
                <h5 className="card-title">{mueble.nombreMueble}</h5>
                <p className="card-text">
                  Tipo: {mueble.tipo}<br/>
                  Stock: <strong>{mueble.stock}</strong>
                </p>
                <h4 className="text-primary mt-auto">${mueble.precioBase}</h4>
                <button 
                  onClick={() => handleCotizar(mueble)}
                  className="btn btn-success mt-2"
                >
                  Cotizar Ahora
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default VistaCliente;