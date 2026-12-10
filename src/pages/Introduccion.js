import React from 'react';
import BackLink from '../components/BackLink';

// TODO: escribir aquí qué se documenta en el portafolio y por qué es importante
function Introduccion() {
  return (
    <section className="section page">
      <BackLink />
      <h2>Introducción</h2>
      <p>
        En este sitio se muestran y documentan las evidencias de las actividades realizadas en la materia de 
    Cómputo en la nube en el periodo de agosto-diciembre del año 2026. Van desde la unidad 1 hasta la unidad 4 que fueron presentadas a lo largo de la materia.
      </p>
    </section>
  );
}

export default Introduccion;
