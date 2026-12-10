import React from 'react';
import BackLink from '../components/BackLink';
import { listaAnexos } from '../data/anexos'; // Ajusta la ruta según tu carpeta

function Anexos() {
  return (
    <section className="section page">
      <BackLink />
      <h2>Anexos</h2>

      <div className="anexos-grid">
        {listaAnexos.map((anexo) => (
          <article key={anexo.id} className="anexo-card">
            <span className="anexo-actividad">{anexo.actividad}</span>
            <h3>{anexo.titulo}</h3>
            <p>{anexo.descripcion}</p>
            <a
              href={anexo.linkPdf}
              target="_blank"
              rel="noopener noreferrer"
            >
              Ver PDF
            </a>
          </article>
        ))}
      </div>
    </section>
  );
}

export default Anexos;
