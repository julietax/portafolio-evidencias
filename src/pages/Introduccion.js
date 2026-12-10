import React from 'react';
import BackLink from '../components/BackLink';

// TODO: escribir aquí qué se documenta en el portafolio y por qué es importante
function Introduccion() {
  return (
    <section className="section page">
      <BackLink />
      <h2>Introducción</h2>
      <p>
        [Escribe aquí una breve descripción del propósito del portafolio: qué se
        documenta, por qué es importante y cuál fue el enfoque o metodología que
        seguiste a lo largo del curso.]
      </p>
    </section>
  );
}

export default Introduccion;
