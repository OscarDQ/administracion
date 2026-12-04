// Resúmenes organizados únicamente por tema (sin referencias a exámenes).
// Los términos entre {{...}} pueden ocultarse en el modo "Ocultar claves".

const TOPIC_SUMMARIES = [
  {
    id: "concepto-recursos",
    shortTitle: "Concepto y recursos",
    title: "Concepto, naturaleza y recursos",
    subtitle: "Definición central, carácter científico/técnico y tipos de recursos",
    blocks: [
      {
        heading: "Definición de Administración (7 bloques)",
        items: [
          "Es una {{ciencia social, disciplina y técnica}}.",
          "Aplica el {{proceso administrativo}} (planear, organizar, dirigir, controlar).",
          "Optimiza el {{capital humano}} y los recursos {{materiales, técnicos y financieros}}.",
          "Lo hace a través del {{esfuerzo coordinado del grupo social}}.",
          "Criterio de desempeño: {{eficiencia y eficacia}}.",
          "Propósito principal: lograr un {{fin común}} (la optimización es el medio, no el fin)."
        ],
        tip: "Truco de examen: alcanzar el objetivo sin eficiencia ni eficacia es incompleto; ambos criterios son obligatorios."
      },
      {
        heading: "Naturaleza y proceso",
        items: [
          "<strong>Ciencia social:</strong> estudia la interacción entre individuos que persiguen fines comunes de forma óptima. Quien dio carácter de ciencia a la administración fue {{Adam Smith}}.",
          "<strong>Técnica:</strong> posee {{procesos y procedimientos concretos}}.",
          "<strong>Funciones administrativas originales (Fayol):</strong> {{planificar, organizar, coordinar, dirigir y controlar}} (5 funciones).",
          "El proceso administrativo debe ser {{constante, continuo y cíclico}}, con fases conectadas entre sí y cada una con {{etapas y principios}}."
        ]
      },
      {
        heading: "Capital humano vs. recursos",
        items: [
          "<strong>Capital humano y recursos humanos NO son sinónimos:</strong> {{capital humano}} reconoce a las personas como seres pensantes y sensibles con conocimientos, habilidades y capacidades (directivos, personal administrativo, trabajadores especializados).",
          "<strong>Recurso material:</strong> bienes físicos tangibles ({{maquinaria, mobiliario, materias primas, edificios}}).",
          "<strong>Recurso técnico:</strong> intangibles operativos ({{procedimientos de trabajo, sistemas informáticos}}).",
          "<strong>Recurso financiero:</strong> dinero y financiamiento ({{efectivo, inversiones, préstamos bancarios}}).",
          "Los recursos materiales, técnicos y financieros generan valor solo gracias al {{capital humano}} y pueden transformarse en recursos financieros si se cambia su finalidad para generar valor económico."
        ]
      }
    ]
  },
  {
    id: "escuelas-autores",
    shortTitle: "Escuelas y autores",
    title: "Evolución de las escuelas y autores",
    subtitle: "Enfoques clásicos, humanistas, calidad, sistemas y contemporáneos",
    blocks: [
      {
        heading: "Antecedentes y enfoque clásico",
        items: [
          "<strong>{{Adam Smith}} ({{Antecedente}}):</strong> división del trabajo; conciliación de intereses entre obreros, industriales y el banquero.",
          "<strong>{{Frederick Winslow Taylor}} ({{Administración científica}}):</strong> estudio científico del trabajo (evitar improvisación).",
          "<strong>{{Henry Gantt}} ({{Administración científica}}):</strong> planeación y programación simultánea con el Diagrama de Gantt.",
          "<strong>{{Frank y Lillian Gilbreth}} ({{Administración científica}}):</strong> estudio de movimientos elementales ({{Therbligs}}).",
          "<strong>{{Henri Fayol}} ({{Administración general}}):</strong> funciones administrativas y principios generales (ej. {{unidad de mando}}).",
          "<strong>{{Max Weber}} ({{Enfoque general}}):</strong> teoría de la burocracia y autoridad {{legal-racional}} (basada en normas y cargo)."
        ],
        tip: "Ojo con la clasificación de clase: Max Weber se ubica en 'Enfoque general'."
      },
      {
        heading: "Enfoque humanista y humano-relacionista",
        items: [
          "<strong>{{Robert Owen}} (antecedente de {{Escuela humanista}}):</strong> defendió mejores condiciones laborales y trato digno porque influían en el desempeño y la vida del trabajador.",
          "<strong>{{Hugo Münsterberg}} ({{Escuela humanista}}):</strong> psicología aplicada a la selección, capacitación y motivación laboral.",
          "<strong>{{Elton Mayo}} ({{Escuela humanista}}):</strong> estudios de Hawthorne; influencia de atención, relaciones grupales y {{normas sociales del grupo}}.",
          "<strong>{{Mary Parker Follett}} (precursora de {{Escuela humano-relacionista}}):</strong> coordinación, resolución constructiva integrando necesidades y concepto de {{poder con}} en lugar de 'poder sobre'.",
          "<strong>{{Abraham Maslow}}:</strong> jerarquía de necesidades; nivel más alto = {{autorrealización}} (accidentes y empleo = {{seguridad}})."
        ],
        tip: "Diferencia frecuente: Mayo y Münsterberg = Escuela humanista; Follett = Escuela humano-relacionista."
      },
      {
        heading: "Neoclásico, estructuralista, sistémico y calidad",
        items: [
          "<strong>{{Peter Drucker}} ({{Enfoque neoclásico}}):</strong> Administración por Objetivos (APO): acordar metas medibles y revisar resultados frente a ellas.",
          "<strong>{{Amitai Etzioni}} ({{Enfoque estructuralista}}):</strong> estudia organización formal, informal, relaciones de poder y vínculos con el entorno.",
          "<strong>{{Ludwig Von Bertalanffy}} y {{Chester Barnard}} ({{Enfoque sistémico}}):</strong> teoría de sistemas, cooperación entre personas, interdependencia entre áreas y {{retroalimentación}} para ajustar procesos.",
          "<strong>{{William Edwards Deming}} ({{Enfoque de calidad}}):</strong> control estadístico y ciclo {{Planear, hacer, verificar y actuar (PHVA)}}.",
          "<strong>{{Kaoru Ishikawa}}, {{Shigeru Mizuno}} y {{Genichi Taguchi}} ({{Enfoque de calidad total}}):</strong> diagrama de {{causa-efecto}}, integración de la calidad en toda la empresa y {{diseño robusto}} menos sensible a variaciones.",
          "<strong>{{Henry Mintzberg}} ({{Enfoque contemporáneo de los roles gerenciales}}):</strong> roles interpersonales, informativos y decisorios."
        ],
        tip: "Fíjate bien: Deming figura como 'Enfoque de calidad'; Ishikawa, Mizuno y Taguchi como 'Enfoque de calidad total'."
      }
    ]
  },
  {
    id: "proceso-piramide",
    shortTitle: "Proceso y pirámide",
    title: "Proceso administrativo y niveles gerenciales",
    subtitle: "Fases, etapas vs. auxiliares, principios y pirámide de autoridad",
    blocks: [
      {
        heading: "Fases: etapas vs. auxiliares",
        items: [
          "<strong>Planear (etapas):</strong> {{misión, objetivos, estrategias, políticas, presupuestos}}.",
          "<strong>Auxiliares de planear:</strong> {{investigación, normas, valores}} (¡no confundir normas con políticas!).",
          "<strong>Organizar (etapas):</strong> {{división del trabajo y coordinación}}.",
          "<strong>Dirigir (etapas):</strong> {{integración, toma de decisiones, comunicación, motivación, supervisión}}.",
          "<strong>Auxiliar de dirigir:</strong> {{liderazgo}}.",
          "<strong>Controlar (etapas):</strong> {{establecer estándares, medir resultados, registrar resultados, comparar resultados con estándares, establecer medidas de corrección}}."
        ],
        tip: "Trampas más comunes: 'Supervisión' e 'Integración' son etapas de Dirigir; 'Establecer estándares' es etapa de Controlar; 'Liderazgo' es auxiliar de Dirigir."
      },
      {
        heading: "Principios por fase",
        items: [
          "<strong>Planear:</strong> principio de la {{unidad}}.",
          "<strong>Organizar:</strong> principios de {{paridad autoridad-responsabilidad}}, {{coordinación}}, {{jerarquía}} y {{del objetivo}}.",
          "<strong>Dirigir:</strong> principios de {{armonía del objetivo}} y {{aprovechamiento del conflicto}}.",
          "<strong>Controlar:</strong> principios de {{oportunidad}}, {{excepción}} y {{costeabilidad}}."
        ]
      },
      {
        heading: "Pirámide de niveles gerenciales",
        items: [
          "<strong>1. {{Gerencia de alto nivel}}</strong> (Gerente general, CEO, Director): responsabilidad {{✓✓✓✓}} (toda la empresa) · autoridad {{✓✓✓}} (sobre gerencia intermedia).",
          "<strong>2. {{Gerencia intermedia}}</strong> (Jefe de producción, ingeniería, RH): responsabilidad {{✓✓✓}} (gran parte) · autoridad {{✓✓}} (sobre primera línea).",
          "<strong>3. {{Gerencia de primera línea o supervisión}}</strong> (Maestro, Prefecto, Jefe de área): responsabilidad {{✓✓}} (parte de la empresa) · autoridad {{✓}} (sobre personal operativo).",
          "<strong>4. {{Personal operativo}}</strong> (Cajero, obrero, auxiliar): ejecución sin personal a cargo; responsabilidad {{✓}} (muy poca) · autoridad {{∅}} (nadie)."
        ]
      }
    ]
  },
  {
    id: "roles-mintzberg",
    shortTitle: "Papeles gerenciales",
    title: "Papeles gerenciales (Henry Mintzberg)",
    subtitle: "Activos internos, pasivos internos y roles externos",
    blocks: [
      {
        heading: "Clasificación vista en clase",
        items: [
          "<strong>Papeles activos internos (4):</strong> {{Líder}}, {{Difusor}}, {{Solucionador de conflictos}} y {{Asignador de recursos}}.",
          "<strong>Papeles pasivos internos (3):</strong> {{Hombre clave o figura destacada}}, {{Centro del sistema}} y {{Emprendedor}}.",
          "<strong>Papeles externos (3):</strong> {{Intercomunicador}}, {{Interlocutor}} y {{Negociador}}."
        ]
      },
      {
        heading: "Cómo distinguir los roles que más se confunden",
        items: [
          "<strong>{{Hombre clave}}:</strong> actos protocolarios, ceremonias y firma oficial de documentos o convenios.",
          "<strong>{{Líder}}:</strong> motiva, escucha, retroalimenta y orienta el desarrollo de su equipo.",
          "<strong>{{Centro del sistema}}:</strong> revisa reportes y monitorea datos internos/externos para estar al tanto.",
          "<strong>{{Difusor}}:</strong> selecciona información relevante recibida y la transmite hacia adentro a su equipo.",
          "<strong>{{Intercomunicador}}:</strong> mantiene contacto frecuente y redes de colaboración con pares externos.",
          "<strong>{{Interlocutor}}:</strong> informa resultados y responde preguntas hacia el público externo (vocero).",
          "<strong>{{Emprendedor}}:</strong> detecta oportunidades de mejora y propone nuevos proyectos o servicios.",
          "<strong>{{Asignador de recursos}}:</strong> compara prioridades y distribuye presupuesto, tiempo o equipo.",
          "<strong>{{Solucionador de conflictos}}:</strong> interviene en choques internos o crisis para restablecer cooperación.",
          "<strong>{{Negociador}}:</strong> acuerda precios, plazos y condiciones contractuales con proveedores u otras partes."
        ]
      }
    ]
  },
  {
    id: "historia-retos",
    shortTitle: "Historia y retos",
    title: "Evolución histórica y retos actuales",
    subtitle: "De las raíces etimológicas y prehispánicas a la gestión sostenible",
    blocks: [
      {
        heading: "Raíces históricas",
        items: [
          "<strong>Antigüedad grecolatina:</strong> término {{Ad minister}} (al servicio o subordinado a otro).",
          "<strong>Civilizaciones originarias / prehispánicas:</strong> organización política, económica, agrícola, militar y {{religiosa}}; planificación agrícola, almacenamiento, grandes obras; los mayas organizaron ciudades, agricultura, tributos y {{comercio}}.",
          "<strong>Feudalismo:</strong> surgimiento de los {{gremios}} (artesanos de un mismo oficio, antecedente de los sindicatos).",
          "<strong>Época colonial:</strong> virreinatos, audiencias y gobiernos {{locales}}; control fiscal/minero/comercial que consolidó explotación y {{desigualdad}} social.",
          "<strong>Siglo XIX (Independencias):</strong> formación de Estados nacionales, ministerios, recaudación y fortalecimiento de {{instituciones públicas}}.",
          "<strong>Industrialización y profesionalización:</strong> técnicas de planificación, supervisión y control; en México surge la carrera de Administración de Empresas en la UNAM en {{1955}}."
        ]
      },
      {
        heading: "Realidad latinoamericana y desafíos actuales",
        items: [
          "<strong>Influencia {{extranjera}}:</strong> adopción de teorías de Europa, EE. UU. y Japón, con necesidad de adaptarlas a la realidad {{local}} mediante adaptación e {{innovación}}.",
          "<strong>Globalización y PyMEs:</strong> mayor atención a productividad, costos y {{competitividad}}; las PyMEs operan en mercados cambiantes con recursos {{limitados}}.",
          "<strong>Transformación {{digital}} y análisis de {{datos}}:</strong> automatización, uso {{responsable}} de la IA y decisiones basadas en información.",
          "<strong>Gestión del {{talento}} humano y {{bienestar social}}:</strong> reducir costos sin descuidar capacitación ni condiciones laborales.",
          "<strong>Ética, {{responsabilidad}} social y desarrollo {{sostenible}}:</strong> transparencia, visión {{integral}} y equilibrio entre economía, personas y protección {{ambiental}} (la dimensión {{económica}} no debe ser el único criterio).",
          "<strong>{{Eficiencia}} operativa:</strong> optimizar recursos y evitar desperdicios; estructura de {{organización departamental}} por funciones."
        ]
      }
    ]
  }
];

