import React from 'react';
import BackLink from '../components/BackLink';
import EvidenceCard from '../components/EvidenceCard';
import evidencias from '../data/evidencias';

function Evidencias() {
  return (
    <section className="section page">
      <BackLink />
      <h2>Evidencias de aprendizaje</h2>
      <div className="evidence-grid">
        {evidencias.map((ev) => (
          <EvidenceCard key={ev.id} {...ev} />
        ))}
      </div>
    </section>
  );
}

export default Evidencias;
