import React from 'react';
import BackLink from '../components/BackLink';

// Conclusión: importancia del portafolio en el proceso de aprendizaje
function Conclusion() {
  return (
    <section className="section page">
      <BackLink />
      <h2>Conclusión</h2>

      <p>
        En este portafolio se reunió el trabajo realizado durante el curso de
        Cómputo en la Nube. En la introducción explicamos qué se documenta y
        por qué es importante tener un registro ordenado de lo que se aprende.
        Después, en los objetivos, planteamos lo que se buscaba lograr: conocer
        los conceptos de la nube, desplegar aplicaciones en plataformas reales
        y aplicar medidas básicas de seguridad.
      </p>

      <p>
        En la sección de evidencias trabajamos con las actividades y prácticas
        del curso. Desplegamos un servidor en AWS, usamos servicios de Azure,
        armamos servidores con virtualización, movimos una aplicación con
        Docker y revisamos la seguridad de los archivos y los permisos en
        Linux. Cada evidencia se acompañó de una descripción, sus resultados y
        una reflexión personal, lo que nos permitió ver con claridad qué se
        hizo y qué se aprendió en cada paso. En la reflexión final reconocimos
        nuestras fortalezas, las áreas en las que aún podemos mejorar y la
        forma en que aplicaremos estos conocimientos en el futuro. Por último,
        en los anexos se agregó el material de apoyo que respalda el trabajo.
      </p>

      <p>
        En general, el portafolio nos ayudó a organizar y revisar todo lo
        trabajado durante el curso, y a darnos cuenta de que pasamos de conocer
        la teoría a poder construir y proteger una aplicación en la nube. Por
        eso lo consideramos una herramienta valiosa para evaluar nuestro propio
        avance y para presentar de forma clara nuestro trabajo.
      </p>
    </section>
  );
}

export default Conclusion;
