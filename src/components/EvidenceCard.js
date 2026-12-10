import React from 'react';

// Componente reutilizable: recibe los datos de UNA evidencia y los muestra en tarjeta
function EvidenceCard({ titulo, fecha, descripcion, resultados, reflexion }) {
  return (
    <div className="evidence-card">
      <h3>{titulo}</h3>
      <p className="evidence-fecha">{fecha}</p>
      <p><strong>Descripción:</strong> {descripcion}</p>
      <p><strong>Resultados:</strong> {resultados}</p>
      <p><strong>Reflexión personal:</strong> {reflexion}</p>
      {/* Aquí puedes agregar capturas de pantalla, links o documentos como anexo */}
    </div>
  );
}

export default EvidenceCard;
