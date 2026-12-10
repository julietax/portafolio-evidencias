import React from 'react';
import BackLink from '../components/BackLink';

// Reflexión final: lo aprendido, fortalezas, áreas de oportunidad y uso a futuro
function ReflexionFinal() {
  return (
    <section className="section page">
      <BackLink />
      <h2>Reflexión final</h2>

      <h3>Lo que aprendimos</h3>
      <p>
        Durante el curso trabajamos primero con los conceptos básicos de la
        computación en la nube: sus características, ventajas, desventajas y
        riesgos, además de los tipos de servicio y los modelos de
        implementación. Después los llevamos a la práctica con el despliegue de
        un servidor Apache en AWS, el uso de MySQL en Azure y una página web
        colaborativa en GitHub. En la unidad 3 se trabajó con virtualización y
        contenedores: armamos tres servidores Ubuntu en VirtualBox, consultamos
        un servicio de Azure Maps desde una página propia y movimos una
        aplicación con Docker de Windows a Ubuntu Server. En la unidad 4
        revisamos la seguridad en la nube, desde los permisos y respaldos de
        los archivos hasta el control de privilegios en Linux, y cerramos con
        un proyecto final: un CRUD de usuarios con arquitectura MVC repartido
        en tres máquinas virtuales.
      </p>

      <h3>Fortalezas</h3>
      <p>
        Una de nuestras fortalezas fue la constancia para resolver problemas
        durante las prácticas. Por ejemplo, cuando no pudimos crear la cuenta
        de Azure Maps desde el portal, usamos Cloud Shell y un ciclo que
        probaba distintas regiones hasta que una funcionó. También documentamos
        cada práctica con capturas y explicaciones.
      </p>

      <h3>Áreas de oportunidad</h3>
      <p>
        Nos falta practicar más la administración de servidores desde la
        terminal sin depender tanto de las guías, y profundizar en temas como
        la configuración de redes y el control de costos de los servicios en la
        nube.
      </p>

      <h3>Aplicación a futuro</h3>
      <p>
        Lo aprendido nos servirá para publicar nuestros propios proyectos en
        servidores reales, usar contenedores para que una aplicación funcione
        igual en cualquier equipo y cuidar la seguridad desde el diseño.
      </p>

      <h3>Síntesis</h3>
      <p>
        En general, el curso nos permitió pasar de la teoría a la práctica y
        entender cómo se construye, se mueve y se protege una aplicación en la
        nube.
      </p>
    </section>
  );
}

export default ReflexionFinal;
