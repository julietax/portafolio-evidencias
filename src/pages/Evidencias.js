import React from 'react';
import BackLink from '../components/BackLink';
import EvidenceCard from '../components/EvidenceCard';
import evidencias from '../data/evidencias';

// Unidades del curso. Para agregar la unidad 4, agrega una línea aquí
// y pon unidad: 4 en sus evidencias.
const unidades = [
  { numero: 1, nombre: 'Unidad 1: Fundamentos de la computación en la nube' },
  { numero: 2, nombre: 'Unidad 2: Plataformas y servicios en la nube' },
  { numero: 3, nombre: 'Unidad 3: Virtualización, microservicios y contenedores' },
];

function Evidencias() {
  return (
    <section className="section page">
      <BackLink />
      <h2>Evidencias de aprendizaje</h2>

      {unidades.map((u) => {
        // Solo las evidencias de esta unidad
        const deLaUnidad = evidencias.filter((ev) => ev.unidad === u.numero);
        if (deLaUnidad.length === 0) return null;

        return (
          <div key={u.numero}>
            <h3 className="unidad-titulo">{u.nombre}</h3>
            <div className="evidence-grid">
              {deLaUnidad.map((ev) => (
                <EvidenceCard key={ev.id} {...ev} />
              ))}
            </div>
          </div>
        );
      })}
    </section>
  );
}

export default Evidencias;
