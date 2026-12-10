import React from 'react';
import BackLink from '../components/BackLink';

// TODO: reemplazar el objetivo general y los específicos por los reales del curso
function Objetivos() {
  const objetivosEspecificos = [
    '[Objetivo específico 1]',
    '[Objetivo específico 2]',
    '[Objetivo específico 3]',
  ];

  return (
    <section className="section page">
      <BackLink />
      <h2>Objetivos</h2>
      <h3>Objetivo general</h3>
      <p>[Objetivo general del curso]</p>
      <h3>Objetivos específicos</h3>
      <ul>
        {objetivosEspecificos.map((obj, i) => (
          <li key={i}>{obj}</li>
        ))}
      </ul>
    </section>
  );
}

export default Objetivos;
