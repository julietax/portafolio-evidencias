import React from 'react';
import { Link } from 'react-router-dom';
import Portada from '../components/Portada';

// Lista de secciones que se muestran como tarjetas en la página de inicio.
// Si agregas una página nueva, solo agrégala aquí y ya sale en el menú.
const secciones = [
  { path: '/introduccion', nombre: 'Introducción', desc: 'Propósito y enfoque del portafolio.' },
  { path: '/objetivos', nombre: 'Objetivos', desc: 'Objetivo general y específicos del curso.' },
  { path: '/evidencias', nombre: 'Evidencias', desc: 'Tareas, prácticas y proyectos realizados.' },
  { path: '/reflexion', nombre: 'Reflexión final', desc: 'Lo aprendido, fortalezas y áreas de oportunidad.' },
  { path: '/conclusion', nombre: 'Conclusión', desc: 'Importancia del portafolio en tu aprendizaje.' },
  { path: '/anexos', nombre: 'Anexos', desc: 'Material extra: certificados, fotos, referencias.' },
];

function Home() {
  return (
    <div>
      <Portada />
      <section className="section">
        <h2>Contenido del portafolio</h2>
        <div className="menu-grid">
          {secciones.map((s) => (
            <Link to={s.path} key={s.path} className="menu-card">
              <h3>{s.nombre}</h3>
              <p>{s.desc}</p>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}

export default Home;
