import React from 'react';

// Deja el nombre del archivo más legible para mostrarlo como texto del enlace
function nombreBonito(archivo) {
  const nombre = archivo
    .replace(/\.[^.]+$/, '')         // quita la extensión
    .replace(/(\d)_(?=\d)/g, '$1.')  // 3_1 se vuelve 3.1
    .replace(/_/g, ' ');             // guiones bajos a espacios
  return archivo.endsWith('.docx') ? nombre + ' (Word)' : nombre;
}

// Tarjeta de UNA evidencia. Los campos que no existan no se muestran
function EvidenceCard({ titulo, fecha, descripcion, resultados, reflexion, archivos }) {
  return (
    <div className="evidence-card">
      <h3>{titulo}</h3>
      {fecha && <p className="evidence-fecha">{fecha}</p>}
      {descripcion && <p><strong>Descripción:</strong> {descripcion}</p>}
      {resultados && <p><strong>Resultados:</strong> {resultados}</p>}
      {reflexion && <p><strong>Reflexión personal:</strong> {reflexion}</p>}

      {/* Un enlace por cada documento de la evidencia (actividad y anexos) */}
      {archivos && archivos.length > 0 && (
        <div className="evidence-archivos">
          <p><strong>Documentos:</strong></p>
          <ul>
            {archivos.map((archivo) => (
              <li key={archivo}>
                <a href={encodeURI('./docs/' + archivo)} target="_blank" rel="noreferrer">
                  {nombreBonito(archivo)}
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}

export default EvidenceCard;
