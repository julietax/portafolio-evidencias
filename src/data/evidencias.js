// Lista de evidencias del curso, separadas por unidad.
// Para agregar una nueva: copia un objeto, cambia el id y la unidad,
// y pon los nombres exactos de los PDFs que están en public/docs.

const evidencias = [
  // ---------- UNIDAD 1 ----------
  {
    id: 1,
    unidad: 1,
    titulo: 'Actividad 1.2: Características de la computación en la nube',
    descripcion: 'Actividad sobre las características de la computación en la nube, con su síntesis.',
    archivos: [
      '1.2_Caracteristicas_CN.pdf',
      'A1-2_Sintesis.pdf',
      '1.2 (1).docx',
    ],
  },
  {
    id: 2,
    unidad: 1,
    titulo: 'Actividad 1.3: Ventajas, desventajas y riesgos',
    descripcion: 'Actividad sobre las ventajas, desventajas y riesgos de la computación en la nube.',
    archivos: [
      '1.3_Ventajas_Desventajas_Riesgos.pdf',
      'A1-3_Ventajas_Desventajas.pdf',
      '1.3 (1).pdf',
    ],
  },
  {
    id: 3,
    unidad: 1,
    titulo: 'Actividad 1.4: Tipos de servicio',
    descripcion: 'Actividad sobre los tipos de servicio de la computación en la nube.',
    archivos: [
      '1.4 Tipos de servicio.pdf',
      'A1-4_Tipos_de_Servicio.pdf',
      'Actividad 1.4 Tipos de Servcicio (2).pdf',
    ],
  },
  {
    id: 4,
    unidad: 1,
    titulo: 'Actividad 1.5: Modelos de implementación',
    descripcion: 'Actividad sobre las modalidades de implementación de la computación en la nube.',
    archivos: [
      '1.5_Modelos_de_Implementacion.pdf',
      'A1-5_Modalidades.pdf',
      '1.5 Actividad Modalidad de implementación de CN.pdf',
    ],
  },
  {
    id: 5,
    unidad: 1,
    titulo: 'Actividad 1.6: Casos de éxito y mapa mental',
    descripcion: 'Casos de éxito de la computación en la nube y mapa mental del tema.',
    archivos: [
      '1.6 Casos de éxito.pdf',
      '1.6 Mapa mental computo en la nube (1).pdf',
      'mapa.docx',
    ],
  },

  // ---------- UNIDAD 2 ----------
  {
    id: 6,
    unidad: 2,
    titulo: 'Actividad 2.1.1: Rentar un servidor Ubuntu en AWS',
    descripcion: 'Renta de un servidor Ubuntu en Amazon Web Services.',
    archivos: ['2.1.1 Rentar un servidor Ubuntu en AWS.pdf'],
  },
  {
    id: 7,
    unidad: 2,
    titulo: 'Actividad 2.2: Explorar Google Cloud',
    descripcion: 'Exploración de la plataforma Google Cloud.',
    archivos: ['2.2 Explorar Goolge Cloud (1).pdf'],
  },
  {
    id: 8,
    unidad: 2,
    titulo: 'Actividad 2.3: Explorar la plataforma Microsoft Azure',
    descripcion: 'Exploración de la plataforma Microsoft Azure.',
    archivos: ['2.3 Explorar plataforma MS Azure (1).pdf'],
  },
  {
    id: 9,
    unidad: 2,
    titulo: 'Actividad 2.3.1: Rentar un servidor Ubuntu en Microsoft Azure',
    descripcion: 'Renta de un servidor Ubuntu en Microsoft Azure.',
    archivos: ['2.3.1 Rentar un servidor Ubuntu en Microsoft Azure.pdf'],
  },
  {
    id: 10,
    unidad: 2,
    titulo: 'Actividad 2.4.1.1: GitHub',
    descripcion: 'Actividad sobre el uso de GitHub.',
    archivos: ['JCR-2.4.1.1 Actividad GitHub.pdf'],
  },
  {
    id: 11,
    unidad: 2,
    titulo: 'Actividad 2.4.1.2: Proyecto de página web estática del ITS',
    descripcion: 'Proyecto de página web estática del ITS, trabajado en GitHub.',
    archivos: ['JCR- 2.4.1.2 Actividad GitHub - Proyecto pagina web estática del ITS (1).pdf'],
  },
  {
    id: 12,
    unidad: 2,
    titulo: 'Actividad 2.5.1.1: Gestor de base de datos',
    descripcion: 'Actividad sobre un gestor de base de datos como herramienta de cómputo en la nube.',
    archivos: ['JCR-2.5.1.1 Herramienta Cómputo en la Nube - Gestor de Base de Datos (1).pdf'],
  },

  // ---------- UNIDAD 3 ----------
  {
    id: 13,
    unidad: 3,
    titulo: 'Actividad 3.1: Modelo de arquitectura web local',
    fecha: '05/10/2026',
    descripcion:
      'Instalamos tres servidores de red con Ubuntu 24.04 en su versión mínima, sin entorno gráfico, dentro de VirtualBox. En el primero se instalaron Apache2, PHP y MySQL, y después se clonó dos veces para tener los servidores A, B y C.',
    resultados:
      'Quedaron tres máquinas virtuales Ubuntu. El servidor A tiene dos tarjetas de red: una en modo adaptador puente, para la red pública, y otra en una red interna llamada redprivada. Los servidores B y C solo tienen la tarjeta de red interna.',
    reflexion:
      'Esta actividad me ayudó a entender cómo se separa una arquitectura web en varios servidores y por qué solo uno necesita estar expuesto. También vi que clonar una máquina ahorra mucho tiempo al armar varios servidores iguales.',
    archivos: ['3_1_Implementar_un_modelo_de_arquitectura_web_local.pdf'],
  },
  {
    id: 14,
    unidad: 3,
    titulo: 'Actividad 3.2: Microservicios de Microsoft Azure',
    fecha: '07/10/2026',
    descripcion:
      'Usamos el servicio Azure Maps para consultar el clima de una ciudad desde una página web. Como hubo problemas al crear la cuenta desde el portal, la creamos en Cloud Shell con un ciclo que prueba las regiones permitidas en la suscripción hasta que una la acepta.',
    resultados:
      'Se creó la cuenta maps-clima-juli, se obtuvo la clave desde la terminal y se configuró CORS para permitir el origen http://localhost:5500. La página El clima de tu ciudad regresó datos correctos: Saltillo con 13.5 °C y parcialmente nublado, y Cancún con 27.1 °C y nublado.',
    reflexion:
      'Aprendí que un servicio en la nube se puede crear desde la terminal y usar desde una página propia, y que las claves de acceso y CORS son parte importante de usar una API de forma segura.',
    archivos: ['JCR-Actividad_3_2_Utilización_de_microservicios_de_MS_Azure.pdf'],
  },
  {
    id: 15,
    unidad: 3,
    titulo: 'Actividad 3.3: Conceptos de virtualización y dockerización',
    fecha: '15/10/2026',
    descripcion:
      'Completamos el capítulo 1 del curso en línea Contenedores y virtualización, llamado Fundamentos de la containerización y la virtualización. Ahí se explica qué es la virtualización, sus ventajas y cómo surgieron los contenedores como una alternativa más ligera.',
    resultados:
      'El capítulo quedó al 100 % y la plataforma lo marcó como completado. Se vieron las diferencias principales entre contenedores y máquinas virtuales para elegir la solución adecuada según la necesidad.',
    reflexion:
      'Este curso me dio la base teórica para la práctica de Docker: ahora entiendo por qué un contenedor es más ligero que una máquina virtual.',
    archivos: ['3_3_Conceptos_de_virtualización_y_doquerización.pdf'],
  },
  {
    id: 16,
    unidad: 3,
    titulo: 'Actividad 3.4: Docker de Windows a Ubuntu Server',
    fecha: '22/10/2026',
    descripcion:
      'Creamos la imagen aula-web:1.0 (Nginx sobre Alpine con un index.html) en Windows con Docker Desktop y la probamos en http://localhost:8080. Después la guardamos en un archivo TAR con docker image save, la copiamos con scp a una máquina virtual con Ubuntu Server 26.04.1 y la cargamos con docker image load.',
    resultados:
      'El ID de la imagen coincidió en Windows y en Ubuntu, con la misma plataforma linux/amd64. En Ubuntu se levantó el contenedor y la página se abrió desde Windows en http://192.168.100.149:8080. El contenedor de Ubuntu es independiente del de Windows, porque se trasladó la imagen y no un contenedor encendido.',
    reflexion:
      'Con esta práctica entendí la diferencia entre una imagen y un contenedor, y que una imagen se puede llevar de un equipo a otro sin instalar nada más que Docker.',
    archivos: ['Practica_Docker_Windows_Ubuntu.pdf'],
  },
];

export default evidencias;
