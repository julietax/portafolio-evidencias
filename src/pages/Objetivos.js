import React from 'react';
import BackLink from '../components/BackLink';

// Objetivos del curso de Cómputo en la Nube
function Objetivos() {
  const objetivosEspecificos = [
    'Identificar las características, ventajas, desventajas y riesgos de la computación en la nube, así como sus tipos de servicio y modelos de implementación.',
    'Desplegar servidores y aplicaciones web en plataformas en la nube como AWS y Microsoft Azure.',
    'Utilizar virtualización y contenedores, con VirtualBox y Docker, para armar servidores y trasladar aplicaciones entre equipos.',
    'Aplicar medidas básicas de seguridad en la nube, como el manejo de permisos, los respaldos y el control de privilegios.',
  ];

  return (
    <section className="section page">
      <BackLink />
      <h2>Objetivos</h2>
      <h3>Objetivo general</h3>
      <p>
        Implementar soluciones de cómputo en la nube mediante servicios de
        proveedores como AWS y Microsoft Azure, virtualización y contenedores,
        para desplegar aplicaciones web de forma segura.
      </p>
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
