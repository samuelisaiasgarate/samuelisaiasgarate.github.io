// Catálogo de la maqueta: 11 cursos de la base y 2 de relleno. Sin códigos internos.
// Precios y fechas son de ejemplo. Los textos vienen de la base de cursos.

window.AREAS = [
  {
    "id": "todos",
    "nombre": "Todos"
  },
  {
    "id": "maritimo",
    "nombre": "Marítimo y Acuícola"
  },
  {
    "id": "educacion",
    "nombre": "Educación y Salud"
  },
  {
    "id": "administrativo",
    "nombre": "Administrativo"
  },
  {
    "id": "oficios",
    "nombre": "Oficios y Servicios"
  }
];

window.CURSOS = [
  {
    "slug": "piloto-rov",
    "titulo": "Técnicas de Manejo y Maniobras con Piloto de Robot Submarino",
    "area": "maritimo",
    "horas": 30,
    "modalidad": "Online y día Práctica presencial",
    "precio": 380000,
    "resumen": "Curso de operación de ROV para inspección de centros de cultivo: armado y calibración del equipo, pilotaje en superficie y fondo, inspección de estructuras y fondeos, extracción de mortalidad, informes técnicos y seguridad a bordo. Incluye 1 día de práctico",
    "incluye": [
      "Introducción a la robótica submarina",
      "Fundamentos de la industria acuícola",
      "Procedimientos y protocolos de inspección"
    ],
    "requisitos": [
      "Cédula de identidad",
      "Conexión a internet para las clases online"
    ]
  },
  {
    "slug": "nee-aula",
    "titulo": "Necesidades Educativas Especiales y su Trabajo en el Aula",
    "area": "educacion",
    "horas": 60,
    "modalidad": "Online",
    "precio": 240000,
    "resumen": "Curso de apoyo a la inclusión educativa: comprensión de las NEE, identificación de barreras para el aprendizaje y aplicación de estrategias de adecuación y apoyo en el aula regular, con marco en la Ley 20.845 y la Ley TEA 21.545.",
    "incluye": [
      "NEE, inclusión y marco normativo",
      "TEA y TDAH",
      "Trabajo en el aula con NEE"
    ],
    "requisitos": [
      "Cédula de identidad",
      "Conexión a internet para las clases online"
    ]
  },
  {
    "slug": "adm-edificios",
    "titulo": "Administración de Edificios y Condominios",
    "area": "administrativo",
    "horas": 60,
    "modalidad": "Online con inscripción en Serviu",
    "precio": 220000,
    "resumen": "Curso de administración de edificios y condominios: gestión financiera, mantenimiento técnico, cumplimiento legal, convivencia, recursos humanos y contabilidad inmobiliaria, con base en la Ley 21.442 y la Ley 19.537.",
    "incluye": [
      "Legislación del sistema inmobiliario",
      "Seguridad y prevención de riesgos",
      "Funciones del administrador"
    ],
    "requisitos": [
      "Cédula de identidad",
      "Conexión a internet para las clases online"
    ]
  },
  {
    "slug": "computacion",
    "titulo": "Computación e Informática Esencial",
    "area": "administrativo",
    "horas": 40,
    "modalidad": "Online",
    "precio": 180000,
    "resumen": "Curso de alfabetización digital: sistema operativo, administración de archivos, configuración de Internet y red, privacidad y seguridad, Word, Excel, PowerPoint e introducción a la inteligencia artificial.",
    "incluye": [
      "Conociendo la computadora",
      "Configurando la computadora",
      "Privacidad y seguridad"
    ],
    "requisitos": [
      "Cédula de identidad",
      "Conexión a internet para las clases online"
    ]
  },
  {
    "slug": "manipulacion-alimentos",
    "titulo": "Manipulación de Alimentos",
    "area": "oficios",
    "horas": 40,
    "modalidad": "Online con práctica laboral presencial en ciudad del alumno",
    "precio": 120000,
    "resumen": "Curso de higiene e inocuidad alimentaria para manipuladores de alimentos: contaminación, enfermedades transmitidas por alimentos, conservación, planes de limpieza, HACCP y normativa sanitaria.",
    "incluye": [
      "Higiene y contaminación de los alimentos",
      "Conservación y prevención de riesgos",
      "Planes de higiene"
    ],
    "requisitos": [
      "Cédula de identidad",
      "Conexión a internet para las clases online"
    ]
  },
  {
    "slug": "inspector-colegios",
    "titulo": "Inspector en Colegios",
    "area": "educacion",
    "horas": 40,
    "modalidad": "Online",
    "precio": 190000,
    "resumen": "Curso de formación para inspectores escolares: convivencia escolar, resguardo y cuidado de estudiantes, protocolos de actuación, gestión de conflictos y coordinación con dirección y docentes.",
    "incluye": [
      "Marco normativo y ecosistema escolar",
      "Perfil y funciones del inspector y del…",
      "Gestión operativa y libro de clases"
    ],
    "requisitos": [
      "Cédula de identidad",
      "Conexión a internet para las clases online"
    ]
  },
  {
    "slug": "cajero-bancario",
    "titulo": "Cajero Bancario",
    "area": "administrativo",
    "horas": 40,
    "modalidad": "Online + práctica laboral presencial en ciudad del alumno",
    "precio": 200000,
    "resumen": "Curso de operación de caja bancaria: conceptos contables, marco legal, apertura y cierre de agencia, manejo y orden del efectivo, arqueos, seguridad, detección de billetes falsos y manejo de cheques.",
    "incluye": [
      "Conceptos básicos de caja y contabilidad",
      "Marco legal y normativa interna",
      "Responsabilidades y apertura/cierre"
    ],
    "requisitos": [
      "Cédula de identidad",
      "Conexión a internet para las clases online"
    ]
  },
  {
    "slug": "bodega-inventario",
    "titulo": "Administración de Bodega e Inventario",
    "area": "administrativo",
    "horas": 60,
    "modalidad": "Online + práctica laboral presencial",
    "precio": 210000,
    "resumen": "Curso de gestión de bodega e inventario: control de stock, clasificación ABC, recepción, picking, despacho, WMS/ERP, KPIs, seguridad operacional y normativa legal.",
    "incluye": [
      "Gestión profesional de stock y control de…",
      "Optimización de procesos logísticos: recepción…",
      "Sistemas modernos de inventariado y tecnología…"
    ],
    "requisitos": [
      "Cédula de identidad",
      "Conexión a internet para las clases online"
    ]
  },
  {
    "slug": "hoteleria",
    "titulo": "Gestión de Pisos y Recepción al Huésped en Hotelería",
    "area": "oficios",
    "horas": 60,
    "modalidad": "Online + práctica laboral presencial",
    "precio": 260000,
    "resumen": "Curso de atención al huésped y servicio de pisos en hotelería: comunicación y protocolos, gestión de requerimientos, minibar, tipos de hoteles, organización del trabajo, limpieza de habitaciones y áreas comunes, ornamentación y primeros auxilios.",
    "incluye": [
      "Comunicación con el huésped",
      "Gestión de requerimientos y servicios anexos",
      "Control y reposición del minibar"
    ],
    "requisitos": [
      "Cédula de identidad",
      "Conexión a internet para las clases online"
    ]
  },
  {
    "slug": "auxiliar-acuicola",
    "titulo": "Auxiliar de Producción Acuícola",
    "area": "maritimo",
    "horas": 60,
    "modalidad": "Semipresencial",
    "precio": 230000,
    "resumen": "Curso de entrada a las faenas de cultivo: tareas básicas de producción en centros de cultivo, alimentación, muestreos, limpieza de estructuras, bioseguridad y trabajo seguro a bordo de balsas.",
    "incluye": [
      "Generalidades de la acuicultura",
      "Calidad del agua y su control",
      "Instalaciones en acuicultura"
    ],
    "requisitos": [
      "Cédula de identidad",
      "Conexión a internet para las clases online"
    ]
  },
  {
    "slug": "seguridad-abordo",
    "titulo": "Seguridad y Familiarización a Bordo (OMI 1.13, 1.19, 1.20)",
    "area": "maritimo",
    "horas": 20,
    "modalidad": "Presencial",
    "precio": 280000,
    "resumen": "Curso obligatorio para obtener el permiso de embarque: formación básica de seguridad que exige la autoridad marítima, con nomenclatura y organización a bordo, primeros auxilios, supervivencia personal y prevención de incendios.",
    "incluye": [
      "Nomenclatura náutica básica y organización a…",
      "Primeros auxilios básicos (6 h)",
      "Prevención y lucha contra incendio (4 h)"
    ],
    "requisitos": [
      "Cédula de identidad",
      "Conexión a internet para las clases online"
    ]
  },
  {
    "slug": "grua-horquilla",
    "titulo": "Operación de Grúa Horquilla",
    "area": "oficios",
    "horas": 24,
    "modalidad": "Presencial",
    "precio": 150000,
    "resumen": "Manejo seguro de grúa horquilla en bodega y puerto: revisión diaria, carga, traslado y estiba.",
    "incluye": [
      "Checklist y mantención básica",
      "Carga, estabilidad y sujeción",
      "Traslado y descarga en zona segura"
    ],
    "requisitos": [
      "18 años cumplidos",
      "Licencia de conducir vigente"
    ]
  },
  {
    "slug": "primeros-auxilios",
    "titulo": "Primeros Auxilios Básicos",
    "area": "oficios",
    "horas": 16,
    "modalidad": "Presencial",
    "precio": 90000,
    "resumen": "Respuesta inicial ante una emergencia: evaluación de la escena, RCP, hemorragias e inmovilización.",
    "incluye": [
      "Evaluación primaria",
      "RCP y uso de DEA",
      "Hemorragias e inmovilización"
    ],
    "requisitos": [
      "Sin requisitos previos",
      "Ropa cómoda para la práctica"
    ]
  }
];

window.DETALLE = {
  "piloto-rov": {
    "dirigido": "Personas que operan o van a operar ROV en centros de cultivo, empresas de servicio submarino, puertos, industria marítima y faenas offshore.",
    "objetivos": "Operar un ROV en faenas de inspección de centros de cultivo e infraestructura marítima, ejecutando maniobras seguras en superficie y fondo, manteniendo el equipo y generando informes técnicos de la operación.",
    "metodologia": "Formación teórico-práctica con equipo ROV, simuladores y práctica en agua. Incluye clases expositivas, talleres presenciales y asincrónicos, pilotaje en superficie y fondo, calibración y mantenimiento. Evaluación práctica por lista de cotejo y examen teórico; se recomienda un máximo de 6 participantes por equipo para…",
    "programa": [
      {
        "t": "Módulo 1 · Introducción a la robótica submarina",
        "d": "conceptos generales, historia y evolución de los ROV, clasificación, aplicaciones en acuicultura y otros sectores, fichas técnicas DTG3 y BlueROV2."
      },
      {
        "t": "Módulo 2 · Fundamentos de la industria acuícola",
        "d": "elementos de un centro de engorda, configuración de un centro de cultivo, checklist, bitácoras y registro RCA, terminología acuícola y servicios de…"
      },
      {
        "t": "Módulo 3 · Procedimientos y protocolos de inspección",
        "d": "inspección de sistemas de cultivo y líneas de fondeo, extracción de mortalidad con pala y quiñe, protocolos de seguridad en trabajos acuícolas."
      },
      {
        "t": "Módulo 4 · Informes técnicos con Adobe InDesign",
        "d": "introducción a InDesign, comandos básicos, código de colores, rosa de los vientos y creación de informes técnicos en PDF interactivo."
      },
      {
        "t": "Módulo 5 · Talleres prácticos de informes",
        "d": "talleres 1 y 2 presenciales; talleres 3, 4 y 5 asincrónicos."
      },
      {
        "t": "Módulo 6 · Sistema y componentes del BlueROV2",
        "d": "componentes, puesta en marcha, software de operación, calibración, diagnóstico y mantenimiento preventivo."
      },
      {
        "t": "Módulo 7 · Sistema y componentes del DTG3",
        "d": "componentes externos e internos, software controlador, calibraciones, ajustes de cámara, carga/descarga/embalaje, fallas comunes."
      },
      {
        "t": "Módulo 8 · Técnicas de operación segura con ROV",
        "d": "pilotaje y movilidad, profundímetro y compás magnético, configuración y calibración, maniobras de mayor dificultad y práctica evaluativa."
      },
      {
        "t": "Módulo 9 · Seguridad y familiarización a bordo (DIRECTEMAR)",
        "d": "nomenclatura náutica básica, supervivencia personal, prevención y lucha contra incendios, primeros auxilios básicos."
      }
    ],
    "dyn": {
      "tipo": "flujo",
      "titulo": "Una faena de inspección, de punta a punta",
      "pasos": [
        {
          "t": "Preparar el equipo",
          "d": "Armado, lastre, calibración y prueba en cubierta antes de largar."
        },
        {
          "t": "Largar y pilotar",
          "d": "Descenso controlado, referencia de fondo y maniobra según corriente."
        },
        {
          "t": "Inspeccionar",
          "d": "Jaulas, redes y fondeos; extracción de mortalidad con pala y quiñe."
        },
        {
          "t": "Registrar",
          "d": "Bitácora, fotografías y datos de la inspección."
        },
        {
          "t": "Informar",
          "d": "Informe técnico en PDF con hallazgos y recomendaciones."
        }
      ]
    }
  },
  "nee-aula": {
    "dirigido": "Docentes de aula regular, asistentes de la educación, educadoras y técnicos de párvulos, inspectores, asistentes de aula, profesionales de equipos PIE, colegios y escuelas, y padres y apoderados de estudiantes con NEE. Personas mayores de 18 años con educación media completa.",
    "objetivos": "Apoyar a docentes, educadoras y asistentes de la educación con orientaciones y estrategias para reconocer las NEE presentes en el aula y aplicar apoyos y adecuaciones que permitan la participación y el aprendizaje de todos los estudiantes, en un marco de inclusión y equidad.",
    "metodologia": "Metodología teórico-práctica, activa, participativa, cercana a la realidad laboral y colaborativa. Clases sincrónicas por Zoom/Meet/Teams y materiales asincrónicos en Moodle; las clases en vivo quedan grabadas. Evaluación permanente por módulo, en términos de competencias logradas y no logradas.",
    "programa": [
      {
        "t": "Módulo 1 · NEE, inclusión y marco normativo",
        "d": "qué son las NEE, discapacidad e inclusión; Ley 20.845 y Ley TEA 21.545; barreras para el aprendizaje."
      },
      {
        "t": "Módulo 2 · TEA y TDAH",
        "d": "trastornos del espectro autista, detección y trabajo posterior al diagnóstico; trastorno por déficit atencional e hiperactividad; contexto educativo…"
      },
      {
        "t": "Módulo 3 · Trabajo en el aula con NEE",
        "d": "inclusión, exclusión, barreras, docente inclusivo, aula inclusiva, modelos de inclusión, métodos, caso práctico y conclusión."
      },
      {
        "t": "Módulo 4 · Trabajo práctico",
        "d": "trabajo práctico por cada alumno/a."
      }
    ],
    "dyn": {
      "tipo": "mapa",
      "titulo": "Cómo se ordena la respuesta educativa",
      "centro": "Inclusión en el aula",
      "ramas": [
        {
          "t": "Barreras",
          "d": "Lo que impide participar: físicas, curriculares y actitudinales."
        },
        {
          "t": "Apoyos",
          "d": "Ajustes, materiales y tiempos que permiten aprender con el grupo."
        },
        {
          "t": "Evaluación",
          "d": "Instrumentos diversificados y registro de avances."
        },
        {
          "t": "Comunidad",
          "d": "Familia y equipo de aula trabajando en la misma dirección."
        }
      ]
    }
  },
  "adm-edificios": {
    "dirigido": "Emprendedores, conserjes, público general, administradores empíricos y empresas inmobiliarias que quieren profesionalizar la administración de edificios y condominios.",
    "objetivos": "Formar administradores capaces de gestionar integralmente un edificio o condominio, aplicando el marco legal de la copropiedad, controlando finanzas y gastos comunes, coordinando el mantenimiento y la seguridad, y conduciendo la convivencia y los recursos humanos.",
    "metodologia": "Modalidad 100% online con clases sincrónicas por Zoom, Teams o Meet y materiales asincrónicos en Moodle. Metodología por competencias: fundamentos teóricos, práctica aplicada con simulaciones y evaluación permanente por desempeño. La práctica laboral es opcional en la ciudad del alumno.",
    "programa": [
      {
        "t": "Módulo 1 · Legislación del sistema inmobiliario",
        "d": "Ley 19.537 sobre copropiedad; marco laboral aplicado a la administración."
      },
      {
        "t": "Módulo 2 · Seguridad y prevención de riesgos",
        "d": "control de accesos, protección de instalaciones, planes de contingencia y combate contra incendios/emergencias."
      },
      {
        "t": "Módulo 3 · Funciones del administrador",
        "d": "rol integral, gestión de recepciones, análisis del mercado objetivo, marketing, relaciones públicas y manejo de medios."
      },
      {
        "t": "Módulo 4 · Estructura organizativa",
        "d": "conducción de asambleas, administración de bienes corporativos, gestión de gastos comunes y fondos de reserva."
      },
      {
        "t": "Módulo 5 · Contabilidad inmobiliaria",
        "d": "cálculo de gastos comunes y remuneraciones, control de gastos, seguros inmobiliarios y aplicación del INPC."
      },
      {
        "t": "Módulo 6 · Mantenimiento general",
        "d": "mantención de equipos y maquinarias, subcontratación, Sello Verde, Ley 20.296 e informes de gestión."
      }
    ],
    "dyn": {
      "tipo": "ciclo",
      "titulo": "El ciclo de la administración",
      "pasos": [
        {
          "t": "Asamblea",
          "d": "Los copropietarios acuerdan prioridades y aprueban el presupuesto."
        },
        {
          "t": "Presupuesto",
          "d": "Gastos comunes, fondo de reserva y plan de mantención."
        },
        {
          "t": "Operación",
          "d": "Servicios, personal, contratos y tareas del período."
        },
        {
          "t": "Rendición",
          "d": "Cuentas claras al cierre y vuelta a la asamblea."
        }
      ]
    }
  },
  "computacion": {
    "dirigido": "Emprendedores, empresas, particulares, estudiantes y personas que quieren certificar sus conocimientos de computación y desenvolverse con éxito en el mundo laboral.",
    "objetivos": "Proporcionar información esencial y lograr un desempeño eficiente y efectivo de los dispositivos y programas utilizados para el manejo y la configuración de un computador, incluyendo sistema operativo, Internet, seguridad, ofimática e inteligencia artificial.",
    "metodologia": "Metodología teórico-práctica con énfasis en el hacer aplicado de la ofimática de nivel intermedio. Actividades activas, participativas y colaborativas. Clases sincrónicas por Zoom, Google Meet o Teams y materiales asincrónicos en Moodle. Evaluación permanente por módulo, en términos de competencias logradas y no…",
    "programa": [
      {
        "t": "Módulo I · Conociendo la computadora",
        "d": "la computadora, Windows 10 u otras versiones, ventanas, archivos y carpetas, configuración del sistema y de dispositivos."
      },
      {
        "t": "Módulo II · Configurando la computadora",
        "d": "configuración de Internet y red, personalización de Windows, aplicaciones, hora e idioma."
      },
      {
        "t": "Módulo III · Privacidad y seguridad",
        "d": "accesibilidad, privacidad, seguridad y unidades de medida."
      },
      {
        "t": "Módulo IV · La informática",
        "d": "seguridad de la información, escaneo en la red y sus propósitos, amenazas de malware y prevención."
      },
      {
        "t": "Módulo V · Ofimática e inteligencia artificial",
        "d": "Microsoft Word, Excel, PowerPoint e inteligencia artificial."
      }
    ],
    "dyn": {
      "tipo": "escalera",
      "titulo": "Cinco escalones, de cero a la IA",
      "niveles": [
        {
          "t": "La computadora",
          "d": "Windows, ventanas, archivos y carpetas."
        },
        {
          "t": "Configurarla",
          "d": "Red, aplicaciones, hora e idioma."
        },
        {
          "t": "Privacidad",
          "d": "Accesibilidad, seguridad y unidades de medida."
        },
        {
          "t": "La informática",
          "d": "Malware, escaneo en la red y prevención."
        },
        {
          "t": "Ofimática e IA",
          "d": "Word, Excel y PowerPoint con apoyo de inteligencia artificial."
        }
      ]
    }
  },
  "manipulacion-alimentos": {
    "dirigido": "Emprendedores, empresarios, personal de casinos, restaurantes, plantas de proceso (salmoneras, frutícolas) y personal de alimentación de establecimientos escolares e instituciones afines.",
    "objetivos": "Adquirir los conocimientos necesarios para la manipulación segura de alimentos, reconocer enfermedades e intoxicaciones alimentarias, aplicar prácticas correctas de higiene y conservación, y comprender los principios del Sistema HACCP.",
    "metodologia": "Metodología teórico-práctica con énfasis en el hacer aplicado. Actividades activas, participativas, cercanas a la realidad laboral y colaborativas. Docencia online con clases sincrónicas (Zoom, Google Meet, Teams) y asincrónicas (Moodle). Evaluación permanente por módulo, en términos de competencias logradas y no…",
    "programa": [
      {
        "t": "Módulo 1 · Higiene y contaminación de los alimentos",
        "d": "fuentes de contaminación física, química y biológica; alérgenos; alteración y contaminación; factores de crecimiento bacteriano; enfermedades…"
      },
      {
        "t": "Módulo 2 · Conservación y prevención de riesgos",
        "d": "métodos de conservación, etiquetado y envasado, almacenamiento, higiene de los manipuladores, limpieza e higiene."
      },
      {
        "t": "Módulo 3 · Planes de higiene",
        "d": "formación de manipuladores; mantenimiento de locales, instalaciones y equipos; limpieza y desinfección; control de plagas; control del agua; buenas…"
      },
      {
        "t": "Módulo 4 · HACCP y normativa",
        "d": "aspectos generales de HACCP/APPCC; Ley de Información Alimentaria (alérgenos); prevención de epidemias; documentación de autocontrol; ejercicios…"
      }
    ],
    "dyn": {
      "tipo": "flujo",
      "titulo": "La cadena que no se puede cortar",
      "pasos": [
        {
          "t": "Recepción",
          "d": "Control de temperatura, envase y rotulado al ingreso."
        },
        {
          "t": "Almacenamiento",
          "d": "Separación por tipo, cadena de frío y rotación."
        },
        {
          "t": "Preparación",
          "d": "Higiene del manipulador, utensilios y evitación de contaminación cruzada."
        },
        {
          "t": "Servicio",
          "d": "Mantención de temperaturas y tiempos de exposición."
        },
        {
          "t": "Limpieza",
          "d": "Plan de limpieza, registros y manejo de residuos."
        }
      ]
    }
  },
  "inspector-colegios": {
    "dirigido": "Inspectores educacionales, asistentes de aula, personal de convivencia escolar y equipos directivos que necesitan comprender el rol de inspectoría en establecimientos escolares.",
    "objetivos": "Formar inspectores y asistentes de aula capaces de resguardar el orden, la seguridad y la sana convivencia escolar, gestionar el libro de clases y los registros oficiales, aplicar protocolos de emergencia y primeros auxilios, y mediar en conflictos y situaciones de violencia escolar conforme al marco normativo chileno.",
    "metodologia": "Formación teórico-práctica: clases expositivas, ejercicios aplicados y revisión de casos, con evaluación por módulo.",
    "programa": [
      {
        "t": "Módulo 1 · Marco normativo y ecosistema escolar",
        "d": "MINEDUC, Superintendencia, Agencia de Calidad, Ley SEP, LGE, niveles y tipos de establecimientos, comunidad educativa."
      },
      {
        "t": "Módulo 2 · Perfil y funciones del inspector y del asistente de aula",
        "d": "macro y micro-gestión, autoridad delegada, derechos y deberes, líneas éticas, requisitos del asistente."
      },
      {
        "t": "Módulo 3 · Gestión operativa y libro de clases",
        "d": "asistencia, firmas, hojas de vida, nóminas, SIGE, horarios, turnos, pases JUNAEB, orden y seguridad del local."
      },
      {
        "t": "Módulo 4 · Seguridad escolar y Plan PISE",
        "d": "comité de seguridad, metodologías AIDEP y ACCEDER, evacuación, sismo, incendio, artefacto explosivo."
      },
      {
        "t": "Módulo 5 · Primeros auxilios en el colegio",
        "d": "epistaxis, luxaciones, esguinces, traumatismo craneoencefálico, activación del seguro escolar y derivación."
      },
      {
        "t": "Módulo 6 · Convivencia y protocolos legales",
        "d": "Ley 20.536, bullying, ciberbullying, sexting, armas, agresiones, denuncia y mediación."
      },
      {
        "t": "Módulo 7 · Manejo conductual y análisis funcional",
        "d": "expectativas claras, refuerzo positivo, señales de alerta, plan individual, autocontrol y AFC (antecedente-conducta-consecuencia)."
      }
    ],
    "dyn": {
      "tipo": "flujo",
      "titulo": "La ronda de supervisión",
      "pasos": [
        {
          "t": "Ingreso",
          "d": "Control de accesos, identificación y registro de visitas."
        },
        {
          "t": "Patios",
          "d": "Rondas por recreos, puntos ciegos y flujos de estudiantes."
        },
        {
          "t": "Salas",
          "d": "Verificación de asistencia y condiciones del aula."
        },
        {
          "t": "Cierre",
          "d": "Salida de estudiantes, cierre de dependencias y novedades."
        },
        {
          "t": "Reporte",
          "d": "Libro de novedades y aviso al encargado."
        }
      ]
    }
  },
  "cajero-bancario": {
    "dirigido": "Cajeros bancarios, personal de caja y personas que se desempeñan o quieren desempeñarse en atención de caja en entidades financieras.",
    "objetivos": "Controlar, registrar, contabilizar, administrar y ordenar el efectivo que ingresa y sale de la caja, aplicando la normativa interna y externa, los procedimientos de apertura y cierre, el arqueo de caja y las medidas de seguridad y detección de billetes falsos.",
    "metodologia": "Formación teórico-práctica: clases expositivas, ejercicios aplicados y revisión de casos, con evaluación por módulo.",
    "programa": [
      {
        "t": "Módulo 1 · Conceptos básicos de caja y contabilidad",
        "d": "seguridad en la agencia, concepto de caja, cajero, cuenta, debe y haber."
      },
      {
        "t": "Módulo 2 · Marco legal y normativa interna",
        "d": "secreto bancario, prohibición de abandonar el puesto, resguardo del sello, tratamiento y custodia de documentos."
      },
      {
        "t": "Módulo 3 · Responsabilidades y apertura/cierre",
        "d": "seguridad de la agencia, cajeros automáticos, preparación del puesto, cambio de fecha del sello."
      },
      {
        "t": "Módulo 4 · Procesos operativos y manejo de efectivo",
        "d": "apertura de caja, atención al cliente, orden del efectivo, armado de lomo/paquete/fajo, tipos de transacciones, canje y fraccionamiento."
      },
      {
        "t": "Módulo 5 · Arqueo, cierre y seguridad",
        "d": "recuento y verificación del efectivo, cotejo de comprobantes, faltantes y sobrantes, legajo, conteo rápido, detección y custodia de billetes falsos."
      },
      {
        "t": "Módulo 6 · Documentos mercantiles y cheques",
        "d": "partes del cheque, endoso, plazo de presentación y causales de rechazo."
      }
    ],
    "dyn": {
      "tipo": "flujo",
      "titulo": "La jornada de caja",
      "pasos": [
        {
          "t": "Apertura",
          "d": "Asignación de caja, conteo inicial y firma."
        },
        {
          "t": "Atención",
          "d": "Identificación del cliente y verificación de documentos."
        },
        {
          "t": "Operaciones",
          "d": "Depósitos, giros, pagos y venta de productos."
        },
        {
          "t": "Arqueo",
          "d": "Cuadratura de documentos y efectivo."
        },
        {
          "t": "Cierre",
          "d": "Entrega de caja, respaldo y registro de diferencias."
        }
      ]
    }
  },
  "bodega-inventario": {
    "dirigido": "Profesionales y operadores logísticos, bodegueros y personal que gestiona inventarios, recepción, almacenamiento y despacho.",
    "objetivos": "Desarrollar competencias teórico-prácticas en gestión de inventarios, optimización de procesos de recepción y despacho, uso de software WMS/ERP y prevención de riesgos operacionales, aplicando la normativa legal de almacenamiento.",
    "metodologia": "Modalidad E-Learning 100% virtual con 40 horas de clases sincrónicas por Zoom/Teams y 80 horas de talleres asincrónicos en Moodle. Estrategia: clases interactivas, foros, análisis de datos, simulaciones y casos reales. Evaluación: 30% pruebas teóricas modulares, 50% talleres prácticos digitales y 20% proyecto final…",
    "programa": [
      {
        "t": "Módulo I · Gestión profesional de stock y control de existencias (30 h)",
        "d": "fundamentos de inventarios, tipos de stock, clasificación ABC, modelos de reposición (ROP, punto de pedido, stock mínimo/máximo), valorización…"
      },
      {
        "t": "Módulo II · Optimización de procesos logísticos: recepción, picking y despacho (30 h)",
        "d": "lay-out, zonas de estibación, pasillos de flujo continuo, muelles rápidos, recepción digital, estrategias de picking (wave, zone, batch), packing…"
      },
      {
        "t": "Módulo III · Sistemas modernos de inventariado y tecnología WMS/ERP (30 h)",
        "d": "WMS como cerebro de la bodega, integración con ERP (SAP/Softland), escáneres de código de barras, RFID, inventarios cíclicos y KPIs (ERI, Fill Rate…"
      },
      {
        "t": "Módulo IV · Seguridad operacional, almacenamiento y normativa legal (30 h)",
        "d": "Ley 16.744 y DS 594, Ley 20.001, prevención integral, matriz de riesgo, SUSPEL, EPP, DS 43, hojas de seguridad y plan de contingencia."
      }
    ],
    "dyn": {
      "tipo": "flujo",
      "titulo": "Del camión a la estantería y de vuelta",
      "pasos": [
        {
          "t": "Recepción",
          "d": "Guía de despacho, revisión y firma conforme."
        },
        {
          "t": "Ubicación",
          "d": "Codificación, ubicación física y registro en el sistema."
        },
        {
          "t": "Picking",
          "d": "Selección por pedido, control de cantidades y embalaje."
        },
        {
          "t": "Despacho",
          "d": "Documentación, transporte y trazabilidad."
        },
        {
          "t": "Conteo",
          "d": "Inventario periódico y ajuste de diferencias."
        }
      ]
    }
  },
  "hoteleria": {
    "dirigido": "Personal de hotelería: mucamas, personal de pisos, recepción y atención al huésped.",
    "objetivos": "Atender los requerimientos del huésped con comunicación formal y protocolos de servicio, gestionar los requerimientos y servicios anexos, controlar el minibar y el stock, y ejecutar las tareas de limpieza, alistamiento y ornamentación de habitaciones y áreas comunes conforme a normas de seguridad y prevención de riesgos.",
    "metodologia": "Formación teórico-práctica: clases expositivas, ejercicios aplicados y revisión de casos, con evaluación por módulo.",
    "programa": [
      {
        "t": "Módulo 1 · Comunicación con el huésped",
        "d": "tipología de clientes, Ley 20.422, técnicas de comunicación, objeciones y reclamos, confidencialidad, empatía, protocolos de actuación, saludo y…"
      },
      {
        "t": "Módulo 2 · Gestión de requerimientos y servicios anexos",
        "d": "registro, derivación y respuesta a requerimientos del huésped."
      },
      {
        "t": "Módulo 3 · Control y reposición del minibar",
        "d": "componentes, lectura de etiquetas, control de inventario, formularios, reposición y tipos de productos."
      },
      {
        "t": "Módulo 4 · Tipos de hoteles y rol de la mucama",
        "d": "reglamento de clasificación, terminología hotelera, relaciones interdepartamentales, organigrama y funciones de la mucama."
      },
      {
        "t": "Módulo 5 · Organización del trabajo asignado",
        "d": "office de pisos, clasificación de pisos y revestimientos, cronogramas y horarios, preparación de equipos, carro e insumos, control de stock."
      },
      {
        "t": "Módulo 6 · Limpieza de baño y habitación",
        "d": "productos, riesgos, simbología, técnicas de limpieza, amenities, ropa de huésped, armado de cama en ocho pasos, ropa blanca, papelería y derivación a…"
      },
      {
        "t": "Módulo 7 · Limpieza de pisos, mobiliario y ornamentación",
        "d": "revestimientos, alfombras, cortinas, mobiliario, elementos decorativos, decoración floral y con frutas, áreas comunes y residencias para la tercera…"
      },
      {
        "t": "Módulo 8 · Primeros auxilios",
        "d": "accidentes eléctricos, intoxicaciones y normativa de prevención de riesgos laborales."
      }
    ],
    "dyn": {
      "tipo": "ciclo",
      "titulo": "El ciclo del huésped",
      "pasos": [
        {
          "t": "Reserva",
          "d": "Tarifas, disponibilidad y registro de preferencias."
        },
        {
          "t": "Check-in",
          "d": "Recepción, identificación y entrega de la habitación."
        },
        {
          "t": "Estadía",
          "d": "Pisos, limpieza, reposición y solicitudes del huésped."
        },
        {
          "t": "Check-out",
          "d": "Cuenta, facturación y despedida."
        }
      ]
    }
  },
  "auxiliar-acuicola": {
    "dirigido": "Personas que trabajan o quieren trabajar como auxiliares u operarios en pisciculturas, centros de engorda y centros de cultivo de la Región de Los Lagos y del sur de Chile.",
    "objetivos": "Comprender los fundamentos de la acuicultura, la calidad del agua, las instalaciones y los manejos de alimentación, y ejecutar las tareas básicas del auxiliar de producción acuícola: alimentación, manejo de mortalidad, monitoreo de parámetros, higiene de instalaciones y manejo de biomasa.",
    "metodologia": "Formación teórico-práctica: clases expositivas, ejercicios aplicados y revisión de casos, con evaluación por módulo.",
    "programa": [
      {
        "t": "Módulo 1 · Generalidades de la acuicultura",
        "d": "objetivos, situación actual y perspectivas, principales especies de cultivo y tipos de cultivo."
      },
      {
        "t": "Módulo 2 · Calidad del agua y su control",
        "d": "tipos de agua, calidad y cantidad, criterios de calidad, cambios del agua en el cultivo y parámetros."
      },
      {
        "t": "Módulo 3 · Instalaciones en acuicultura",
        "d": "tipos de instalaciones, tomas de agua, diseño de tanques y estanques."
      },
      {
        "t": "Módulo 4 · Alimentación y manejos",
        "d": "importancia del alimento, requerimientos nutritivos y fisicoquímicos, manejo del alimento (tasas y frecuencias) y buenas prácticas de cultivo."
      }
    ],
    "dyn": {
      "tipo": "ciclo",
      "titulo": "El ciclo productivo del centro",
      "pasos": [
        {
          "t": "Smolt",
          "d": "Recepción e ingreso de los peces al centro de engorda."
        },
        {
          "t": "Engorda",
          "d": "Alimentación, biometría y control sanitario."
        },
        {
          "t": "Cosecha",
          "d": "Extracción, faenado y despacho a planta."
        },
        {
          "t": "Limpieza",
          "d": "Aseo, retiro de mortalidad y preparación del siguiente ciclo."
        }
      ]
    }
  },
  "seguridad-abordo": {
    "dirigido": "Personas que van a embarcarse por primera vez y necesitan el permiso de embarque, y tripulantes que deben acreditar la formación básica de seguridad; alumnos en práctica, personal de turismo y “agregados al rol”.",
    "objetivos": "Aplicar las medidas de seguridad y los procedimientos de emergencia a bordo de una nave menor, incluyendo nomenclatura náutica, primeros auxilios básicos, supervivencia personal y prevención y lucha contra incendios, conforme al programa aprobado por la autoridad marítima.",
    "metodologia": "Programa teórico-práctico con clases expositivas, demostraciones y ejercicios prácticos en piscina o mar. Evaluación teórica (40%) y práctica (60%), escala 1–10, exigencia mínima 60%, asistencia teórico-práctica mínima 80% y aprobación de un examen práctico. La presentación del curso declara modalidad presencial y 20…",
    "programa": [
      {
        "t": "Módulo I · Nomenclatura náutica básica y organización a bordo (2 h)",
        "d": "nomenclatura de la nave, organización a bordo, equipos de seguridad y emergencia."
      },
      {
        "t": "Módulo II · Primeros auxilios básicos (6 h)",
        "d": "reconocimiento de heridas, hemorragias, quemaduras, fracturas, lesiones eléctricas, pérdida de conciencia, paro respiratorio/cardíaco, mareo, shock…"
      },
      {
        "t": "Módulo III · Prevención y lucha contra incendio (4 h)",
        "d": "tipos y fuentes de ignición, clasificación de incendios, zonas potenciales, medios de control, detección, alarma, agentes extintores, procedimientos…"
      },
      {
        "t": "Módulo IV · Técnicas de supervivencia personal (8 h)",
        "d": "señales de emergencia, dispositivos de supervivencia, simulación de abandono, prevención del pánico, aros salvavidas, ayudas térmicas, chaleco…"
      }
    ],
    "dyn": {
      "tipo": "mapa",
      "titulo": "Quién hace qué en una emergencia",
      "centro": "Emergencia a bordo",
      "ramas": [
        {
          "t": "Contra incendio",
          "d": "Detección, aviso y uso de extintores según el fuego."
        },
        {
          "t": "Abandono de nave",
          "d": "Señal, salvavidas, balsa y orden de embarque."
        },
        {
          "t": "Primeros auxilios",
          "d": "Evaluación de la víctima y traslado seguro."
        },
        {
          "t": "Hombre al agua",
          "d": "Aviso, referencia visual y maniobra de recuperación."
        }
      ]
    }
  },
  "grua-horquilla": {
    "programa": [
      {
        "t": "Revisión diaria",
        "d": "Checklist de horquillas, frenos, luces, neumáticos y niveles."
      },
      {
        "t": "Carga y estabilidad",
        "d": "Centro de gravedad, capacidad residual y sujeción."
      },
      {
        "t": "Traslado",
        "d": "Velocidad, visibilidad, señalización y paso por zonas comunes."
      },
      {
        "t": "Estiba y descarga",
        "d": "Altura permitida, apilado seguro y zona despejada."
      }
    ],
    "dyn": {
      "tipo": "flujo",
      "titulo": "Una maniobra segura de grúa",
      "pasos": [
        {
          "t": "Revisión",
          "d": "Checklist diario: horquillas, frenos, luces y neumáticos."
        },
        {
          "t": "Carga",
          "d": "Centrado, estabilidad y sujeción de la carga."
        },
        {
          "t": "Traslado",
          "d": "Velocidad, visibilidad y señalización del recorrido."
        },
        {
          "t": "Descarga",
          "d": "Estiba, altura permitida y zona despejada."
        }
      ]
    },
    "dirigido": "Operadores de bodega, puerto y centros de distribución que manejan o van a manejar grúa horquilla.",
    "objetivos": "Operar una grúa horquilla cumpliendo las normas de seguridad, revisando el equipo antes de cada turno y ejecutando maniobras de carga, traslado y estiba sin dañar la carga ni a las personas.",
    "metodologia": "Formación teórico-práctica en patio: clase expositiva, revisión guiada del equipo y práctica de maniobras con evaluación por lista de cotejo."
  },
  "primeros-auxilios": {
    "programa": [
      {
        "t": "Evaluación de la escena",
        "d": "Seguridad, consciencia y respiración."
      },
      {
        "t": "RCP y DEA",
        "d": "Compresiones, ventilaciones y uso del desfibrilador."
      },
      {
        "t": "Hemorragias y heridas",
        "d": "Compresión directa, vendaje y control."
      },
      {
        "t": "Inmovilización",
        "d": "Sospecha de lesión y traslado seguro."
      }
    ],
    "dyn": {
      "tipo": "mapa",
      "titulo": "La secuencia que salva",
      "centro": "Primera respuesta",
      "ramas": [
        {
          "t": "Evaluar",
          "d": "Seguridad de la escena, consciencia y respiración."
        },
        {
          "t": "Alertar",
          "d": "Llamado a emergencias con datos concretos."
        },
        {
          "t": "Atender",
          "d": "RCP, hemorragias y posición de recuperación."
        },
        {
          "t": "Contener",
          "d": "Inmovilización y acompañamiento hasta el traslado."
        }
      ]
    },
    "dirigido": "Trabajadores, supervisores y cualquier persona que pueda quedar a cargo de una emergencia en su lugar de trabajo.",
    "objetivos": "Aplicar la secuencia de primera respuesta: asegurar la escena, alertar a emergencias y entregar las maniobras básicas de RCP, control de hemorragias e inmovilización hasta el traslado.",
    "metodologia": "Teórico-práctica con maniquí de RCP, vendajes e inmovilización; evaluación práctica por lista de cotejo y prueba escrita breve."
  }
};
