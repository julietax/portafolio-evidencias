import React from 'react';

// Componente reutilizable: recibe los datos de UNA evidencia y los muestra en tarjeta
function EvidenceCard({ titulo, fecha, descripcion, resultados, reflexion, enlace }) {
  return (
    <div className="evidence-card">
      <h3>{titulo}</h3>
      <p className="evidence-fecha">{fecha}</p>
      <p><strong>Descripción:</strong> {descripcion}</p>
      <p><strong>Resultados:</strong> {resultados}</p>
      <p><strong>Reflexión personal:</strong> {reflexion}</p>
      {/* Si la evidencia tiene enlace, mostramos el botón para abrirlo */}
      {enlace && (
        <p><a href={enlace} target="_blank" rel="noreferrer">Ver evidencia</a></p>
      )}
    </div>
  );
}

export default EvidenceCard;
