export interface Question {
  id: string;
  pregunta: string;
  opciones: string[];
  respuestaCorrecta: number;
  feedback: string;
}

export interface WeeklyCard {
  id: string;
  gancho: string;
  esencia: string;
  datoCoctelero: string;
  categoriaOculta: string;
  preguntas: Question[];
  paraSaberMas?: string;
}

export const weeklyCards: WeeklyCard[] = [
  // ── Disciplina 1: Neurociencia y Psicología Cognitiva ──
  {
    id: "card-001",
    gancho: "¿Por qué tu cerebro no te deja dormir cuando dejas algo a medias?",
    esencia: "En 1927, la psicóloga Bluma Zeigarnik notó que los mozos recordaban perfectamente las órdenes pendientes, pero las olvidaban apenas las entregaban. Descubrió que el cerebro odia las tareas inconclusas y gasta energía manteniéndolas activas en la memoria de trabajo, generando ansiedad.",
    datoCoctelero: "Las series de Netflix usan el efecto Zeigarnik en cada final de temporada dejándote un misterio abierto (cliffhanger) para que no puedas dejar de pensar en el show.",
    categoriaOculta: "Neurociencia / Psicología Cognitiva",
    preguntas: [
      {
        id: "q-001-1",
        pregunta: "¿Qué observó Bluma Zeigarnik en los mozos durante su investigación de 1927?",
        opciones: [
          "Recordaban mejor las órdenes ya entregadas.",
          "Recordaban perfectamente las órdenes pendientes y olvidaban las entregadas.",
          "Tenían memoria fotográfica para todos los pedidos sin excepción."
        ],
        respuestaCorrecta: 1,
        feedback: "Correcto. Zeigarnik observó que los mozos retenían las órdenes activas y las descartaban al completarse, lo que reveló cómo el cerebro prioriza lo inconcluso."
      },
      {
        id: "q-001-2",
        pregunta: "Según el texto, ¿qué ocurre en el cerebro cuando una tarea queda inconclusa?",
        opciones: [
          "El cerebro la descarta automáticamente para liberar energía.",
          "El cerebro la mantiene activa en la memoria de trabajo, generando ansiedad.",
          "El cerebro la transfiere inmediatamente a la memoria a largo plazo."
        ],
        respuestaCorrecta: 1,
        feedback: "Correcto. El cerebro mantiene las tareas pendientes activas en la memoria de trabajo como un mecanismo de priorización, lo que genera la ansiedad que nos empuja a completarlas."
      }
    ],
    paraSaberMas: 'Busca: "Estudio original de Bluma Zeigarnik (1927) sobre la memoria de tareas incompletas" o el concepto de "Cliffhangers y retención de audiencia en la narrativa moderna".',
  },
  {
    id: "card-002",
    gancho: "¿Es verdad que podemos mirar algo fijamente y ser completamente ciegos a ello?",
    esencia: "En un famoso experimento, se le pidió a los participantes que contaran los pases de un equipo de básquetbol. En medio del juego, un hombre disfrazado de gorila cruzó la cancha, se golpeó el pecho y se fue. El 50% de las personas no vio al gorila. Cuando el cerebro se hiperconcentra en una métrica o tarea visual, filtra activamente el resto del mundo.",
    datoCoctelero: "Los magos no son rápidos; simplemente manipulan tu ceguera por inatención para que mires su mano derecha mientras la izquierda esconde la carta.",
    categoriaOculta: "Neurociencia / Psicología Cognitiva",
    preguntas: [
      {
        id: "q-002-1",
        pregunta: "¿Qué porcentaje de participantes no vio al gorila en el experimento de ceguera por inatención?",
        opciones: [
          "10%",
          "75%",
          "50%"
        ],
        respuestaCorrecta: 2,
        feedback: "Correcto. El 50% de los participantes no vio al gorila, demostrando que la hiperconcentración visual filtra activamente información relevante del entorno."
      },
      {
        id: "q-002-2",
        pregunta: "¿Qué mecanismo explica la ceguera por inatención según el texto?",
        opciones: [
          "El cerebro distribuye equitativamente la atención entre todas las tareas.",
          "El cerebro filtra activamente el resto del mundo cuando se hiperconcentra en una tarea visual.",
          "El cerebro siempre procesa toda la información visual disponible sin excepción."
        ],
        respuestaCorrecta: 1,
        feedback: "Correcto. La ceguera por inatención ocurre porque el cerebro, al hiperconcentrarse, activamente descarta información del entorno que considera no relevante para la tarea principal."
      }
    ],
    paraSaberMas: 'Busca: "El experimento del gorila invisible de Christopher Chabris y Daniel Simons" o el fenómeno de "Ceguera al cambio (Change blindness) en diseño de interfaces".',
  },
  {
    id: "card-011",
    gancho: "¿Por qué te cuesta tanto elegir qué cenar después de un día entero programando?",
    esencia: "La Carga Cognitiva es la cantidad de esfuerzo mental que utiliza la memoria de trabajo. El cerebro tiene un 'presupuesto' de energía limitado para el día. Cada pequeña decisión que tomas (resolver un bug, responder un mail, elegir qué ropa ponerte) consume esa energía. Al final del día, entras en Fatiga de Decisión, un estado donde tu cerebro está tan agotado que es incapaz de tomar decisiones lógicas y busca el camino más fácil (comer comida chatarra o procrastinar).",
    datoCoctelero: "Steve Jobs y Mark Zuckerberg usaban siempre la misma playera y jeans todos los días exactamente por esto: para no gastar ni un miligramo de energía mental en elegir ropa.",
    categoriaOculta: "Neurociencia / Psicología Cognitiva",
    preguntas: [
      {
        id: "q-011-1",
        pregunta: "¿Qué es la Carga Cognitiva según el texto?",
        opciones: [
          "La cantidad de información almacenada en la memoria a largo plazo.",
          "La cantidad de esfuerzo mental que utiliza la memoria de trabajo.",
          "El número de tareas que puedes realizar simultáneamente."
        ],
        respuestaCorrecta: 1,
        feedback: "Correcto. La Carga Cognitiva es el esfuerzo mental que demanda la memoria de trabajo, y tiene un presupuesto diario limitado."
      },
      {
        id: "q-011-2",
        pregunta: "¿Qué ocurre durante la Fatiga de Decisión?",
        opciones: [
          "El cerebro se vuelve más eficiente para tomar decisiones rápidas.",
          "El cerebro está tan agotado que busca el camino más fácil.",
          "El cerebro activa la memoria muscular para automatizar decisiones."
        ],
        respuestaCorrecta: 1,
        feedback: "Correcto. Al agotarse el presupuesto de energía, el cerebro no puede tomar decisiones lógicas y opta por la ruta de menor resistencia."
      }
    ],
    paraSaberMas: 'Busca: "Fatiga de decisión (Decision fatigue) de Roy F. Baumeister" o el concepto de "Aversión a la elección de contenido en psicología cognitiva".',
  },
  {
    id: "card-012",
    gancho: "¿Por qué la gente que menos sabe de un tema suele ser la que más opina con total seguridad?",
    esencia: "En psicología, este sesgo cognitivo demuestra que las personas con menos habilidades o conocimientos en un área tienden a sobreestimar drásticamente su propia competencia. Al no saber lo suficiente sobre el tema, carecen de la capacidad lógica para darse cuenta de sus propios errores. Por el contrario, los expertos suelen sufrir de inseguridad, porque al saber tanto, son conscientes de todo lo que les falta por aprender.",
    datoCoctelero: "Charles Darwin lo resumió perfectamente un siglo antes de que se demostrara el efecto: 'La ignorancia engendra confianza con más frecuencia que el conocimiento'.",
    categoriaOculta: "Neurociencia / Psicología Cognitiva",
    preguntas: [
      {
        id: "q-012-1",
        pregunta: "¿Cómo describe el texto a las personas afectadas por el Efecto Dunning-Kruger?",
        opciones: [
          "Sobreestiman drásticamente su propia competencia.",
          "Subestiman sus habilidades por falta de confianza.",
          "Evalúan con precisión sus capacidades reales."
        ],
        respuestaCorrecta: 0,
        feedback: "Correcto. Quienes menos saben sobreestiman su competencia porque carecen del conocimiento necesario para identificar sus propios errores."
      },
      {
        id: "q-012-2",
        pregunta: "¿Por qué los expertos suelen ser inseguros según el texto?",
        opciones: [
          "Porque al saber tanto, son conscientes de todo lo que les falta por aprender.",
          "Porque tienen menos capacidad lógica que los principiantes.",
          "Porque la experiencia genera dudas constantes sobre sus conocimientos."
        ],
        respuestaCorrecta: 0,
        feedback: "Correcto. Cuanto más sabe un experto, más horizonte de desconocimiento percibe, lo que genera una evaluación más modesta de su propia competencia."
      }
    ],
    paraSaberMas: 'Busca: "Estudio original de Justin Kruger y David Dunning (1999)" o el concepto gráfico del "Monte de la Ignorancia y el Valle de la Desesperación".',
  },
  {
    id: "card-013",
    gancho: "¿Por qué un olor de la infancia puede hacerte recordar un momento exacto con más fuerza que una foto?",
    esencia: "Los estímulos visuales y auditivos viajan por un camino largo en el cerebro y pasan por un 'filtro' llamado tálamo antes de ser procesados. Sin embargo, el sentido del olfato está conectado directamente con la amígdala (emociones) y el hipocampo (memoria) sin pasar por ningún filtro. Es una autopista biológica directa. Por eso los aromas disparan recuerdos con una carga emocional y una nitidez brutal.",
    datoCoctelero: "Este fenómeno se llama 'Efecto Proustiano' debido al escritor Marcel Proust, quien escribió una novela entera basada en los recuerdos que le disparó el olor de una magdalena mojada en té.",
    categoriaOculta: "Neurociencia / Psicología Cognitiva",
    preguntas: [
      {
        id: "q-013-1",
        pregunta: "¿Por qué los olores disparan recuerdos más vívidos que las imágenes?",
        opciones: [
          "Porque el olfato viaja directamente a la amígdala y el hipocampo sin pasar por filtros.",
          "Porque el cerebro dedica más espacio al procesamiento olfativo que al visual.",
          "Porque los recuerdos visuales se almacenan en una zona diferente e inaccesible del cerebro."
        ],
        respuestaCorrecta: 0,
        feedback: "Correcto. El olfato es el único sentido con conexión directa a las zonas de emoción y memoria, sin pasar por el filtro del tálamo."
      },
      {
        id: "q-013-2",
        pregunta: "¿Qué nombre recibe el fenómeno literario basado en recuerdos disparados por aromas?",
        opciones: [
          "Efecto Zeigarnik.",
          "Efecto Proustiano.",
          "Efecto Dunning-Kruger."
        ],
        respuestaCorrecta: 1,
        feedback: "Correcto. El Efecto Proustiano debe su nombre al escritor Marcel Proust, quien narró cómo el olor de una magdalena en té desató una novela entera de recuerdos."
      }
    ],
    paraSaberMas: 'Busca: "Anatomía del sistema olfativo y el sistema límbico" o la novela "En busca del tiempo perdido" de Marcel Proust.',
  },
  {
    id: "card-014",
    gancho: "¿Es verdad que pensar de cierta manera puede cambiar físicamente la forma de tu cerebro?",
    esencia: "Durante décadas se creyó que el cerebro adulto era rígido y no cambiaba. Hoy sabemos que gracias a la neuroplasticidad, el cerebro se remodela constantemente. Cada vez que repites un pensamiento, una acción o estudias algo, las conexiones entre esas neuronas se vuelven más gruesas y rápidas, como si pavimentaras una autopista. Lo fascinante es que la atención enfocada basta para activar este cambio físico: donde pones tu atención, tu cerebro cambia su estructura.",
    datoCoctelero: "Los escaneos cerebrales de los taxistas de Londres muestran que el hipocampo (la zona que maneja la memoria espacial) es físicamente mucho más grande que el del resto de la población debido a los años dedicados a memorizar miles de calles.",
    categoriaOculta: "Neurociencia / Psicología Cognitiva",
    preguntas: [
      {
        id: "q-014-1",
        pregunta: "¿Qué descubrimiento cambió la visión tradicional del cerebro adulto?",
        opciones: [
          "Que el cerebro adulto se deteriora irreversiblemente con la edad.",
          "Que el cerebro se remodela constantemente gracias a la neuroplasticidad.",
          "Que el cerebro adulto solo puede aprender un nuevo idioma hasta cierta edad."
        ],
        respuestaCorrecta: 1,
        feedback: "Correcto. La neuroplasticidad demuestra que el cerebro adulto no es rígido, sino que se reconecta físicamente con cada pensamiento y acción repetida."
      },
      {
        id: "q-014-2",
        pregunta: "¿Qué se necesita para activar el cambio físico en el cerebro según el texto?",
        opciones: [
          "Horas de sueño profundo.",
          "Atención enfocada.",
          "Ejercicio cardiovascular intenso."
        ],
        respuestaCorrecta: 1,
        feedback: "Correcto. La atención enfocada es suficiente para que el cerebro inicie la remodelación de sus conexiones neuronales."
      }
    ],
    paraSaberMas: 'Busca: "Neuroplasticidad autodirigida (Self-Directed Neuroplasticity) de Jeffrey M. Schwartz" o "Estudio de plasticidad cerebral en los taxistas de Londres de Eleanor Maguire".',
  },

  // ── Disciplina 2: Arquitectura y Urbanismo ──
  {
    id: "card-003",
    gancho: "¿Por qué los caminos de tierra que cruzan el césped de las plazas son los más importantes?",
    esencia: "En urbanismo, las 'líneas de deseo' son esos senderos de tierra marcados por el desgaste de las pisadas de la gente que decide recortar camino, ignorando las veredas de cemento planificadas por los arquitectos. Representan el camino de menor resistencia y la verdadera necesidad del usuario.",
    datoCoctelero: "Universidades como la de Ohio no construyeron veredas en sus campus el primer año; esperaron a ver dónde el paso de los estudiantes gastaba el césped y ahí construyeron los caminos definitivos.",
    categoriaOculta: "Arquitectura y Urbanismo / Diseño UI/UX",
    preguntas: [
      {
        id: "q-003-1",
        pregunta: "¿Qué representan las 'líneas de deseo' en urbanismo según el texto?",
        opciones: [
          "Los planos aprobados por el municipio para nuevas construcciones.",
          "Los senderos de tierra creados por la gente al recortar camino, reflejando su verdadera necesidad.",
          "Las líneas eléctricas que cruzan los parques públicos."
        ],
        respuestaCorrecta: 1,
        feedback: "Correcto. Las líneas de deseo revelan el comportamiento real del usuario, que prioriza el camino de menor resistencia por sobre el diseño planificado."
      },
      {
        id: "q-003-2",
        pregunta: "¿Qué estrategia usó la Universidad de Ohio para diseñar sus veredas?",
        opciones: [
          "Construyeron todas las veredas siguiendo los planos originales del campus.",
          "Esperaron un año a ver dónde gastaban el césped los estudiantes y ahí construyeron los caminos.",
          "Diseñaron veredas curvas para ralentizar el paso de los peatones."
        ],
        respuestaCorrecta: 1,
        feedback: "Correcto. La universidad observó primero el comportamiento real de los usuarios y luego adaptó la infraestructura a sus patrones naturales."
      }
    ],
    paraSaberMas: 'Busca: "Líneas de deseo (Desire paths) en diseño urbano" o el principio de "Diseño centrado en el usuario y rutas de menor resistencia en UI/UX".',
  },
  {
    id: "card-004",
    gancho: "¿Por qué siempre hace un viento insoportable cuando caminas entre edificios altos?",
    esencia: "En física, el Efecto Venturi demuestra que cuando un fluido (como el aire) pasa por un canal estrecho, su velocidad aumenta drásticamente. En las ciudades modernas, los rascacielos actúan como un embudo gigante. El viento choca contra las paredes de cristal, baja a nivel de la calle y se acelera de golpe al meterse entre las avenidas.",
    datoCoctelero: "En Londres, el rascacielos Bridgewater Place generaba ráfagas tan violentas a sus pies debido a este efecto que llegó a volcar camiones, obligando a la ciudad a instalar pantallas gigantes para frenar el viento.",
    categoriaOculta: "Arquitectura / Física Aplicada",
    preguntas: [
      {
        id: "q-004-1",
        pregunta: "¿Qué ocurre con un fluido cuando pasa por un canal estrecho según el Efecto Venturi?",
        opciones: [
          "Su temperatura disminuye drásticamente.",
          "Su velocidad aumenta drásticamente.",
          "Su densidad se duplica."
        ],
        respuestaCorrecta: 1,
        feedback: "Correcto. El Efecto Venturi establece que al estrecharse el canal de un fluido, su velocidad aumenta para mantener constante el caudal."
      },
      {
        id: "q-004-2",
        pregunta: "¿Cómo actúan los rascacielos en el contexto del Efecto Venturi urbano?",
        opciones: [
          "Como un embudo que acelera el viento.",
          "Como un escudo que bloquea el viento.",
          "Como un ventilador que genera viento artificial."
        ],
        respuestaCorrecta: 0,
        feedback: "Correcto. Los rascacielos canalizan el viento en los estrechos pasajes entre edificios, actuando como embudos que aceleran drásticamente el flujo de aire."
      }
    ],
    paraSaberMas: 'Busca: "Efecto Venturi en microclimas urbanos y rascacielos" o el caso de estudio de "Bridgewater Place en Leeds y mitigación de viento".',
  },
  {
    id: "card-015",
    gancho: "¿Puede la altura del techo de tu habitación alterar tu forma de resolver problemas?",
    esencia: "En psicología ambiental, el Efecto Catedral demuestra que la altura del espacio físico en el que te encuentras cambia tu procesamiento mental. Los espacios con techos altos (3 metros o más) activan una sensación de libertad en el cerebro que estimula el pensamiento abstracto, la creatividad y las ideas globales. Por el contrario, los techos bajos activan el enfoque de detalle, la lógica matemática y el pensamiento concreto.",
    datoCoctelero: "Las empresas de tecnología más grandes del mundo diseñan sus oficinas de desarrollo con techos tipo hangar industrial para evitar que los programadores se bloqueen mentalmente.",
    categoriaOculta: "Arquitectura y Urbanismo / Diseño de Espacios",
    preguntas: [
      {
        id: "q-015-1",
        pregunta: "¿Qué estimulan los techos altos según el Efecto Catedral?",
        opciones: [
          "El pensamiento abstracto, la creatividad y las ideas globales.",
          "El enfoque de detalle y la lógica matemática.",
          "La concentración profunda y la memoria de trabajo."
        ],
        respuestaCorrecta: 0,
        feedback: "Correcto. Los techos altos activan una sensación de libertad que favorece el procesamiento abstracto y creativo."
      },
      {
        id: "q-015-2",
        pregunta: "¿Qué tipo de pensamiento activan los techos bajos?",
        opciones: [
          "La creatividad y las ideas abstractas.",
          "El enfoque de detalle y el pensamiento concreto.",
          "La memoria visual y espacial."
        ],
        respuestaCorrecta: 1,
        feedback: "Correcto. Los techos bajos favorecen la concentración en detalles y tareas lógico-matemáticas."
      }
    ],
    paraSaberMas: 'Busca: "Efecto Catedral (The Cathedral Effect) de Joan Meyers-Levy" o el campo de estudio de la "Psicología Ambiental (Environmental Psychology)".',
  },
  {
    id: "card-016",
    gancho: "¿Por qué reparar una ventana rota a tiempo puede evitar que un barrio entero caiga en la delincuencia?",
    esencia: "Criminólogos y urbanistas descubrieron que si un edificio tiene una ventana rota y nadie la repara, el cerebro humano asume que 'a nadie le importa' ese lugar. Esto rompe la barrera del respeto por el entorno y atrae rápidamente el vandalismo, la basura y, eventualmente, la delincuencia organizada. El desorden genera más desorden porque normaliza la falta de cuidado.",
    datoCoctelero: "La ciudad de Nueva York logró bajar drásticamente sus índices de criminalidad en los años 90 aplicando esta teoría: se enfocaron primero en borrar inmediatamente los grafitis de los metros y arrestar a los que no pagaban el boleto.",
    categoriaOculta: "Arquitectura y Urbanismo / Comportamiento Social",
    preguntas: [
      {
        id: "q-016-1",
        pregunta: "¿Qué asume el cerebro cuando ve una ventana rota sin reparar?",
        opciones: [
          "Que el edificio está en remodelación.",
          "Que a nadie le importa ese lugar.",
          "Que es un lugar peligroso por la noche."
        ],
        respuestaCorrecta: 1,
        feedback: "Correcto. La ventana rota es una señal visual de abandono que rompe la barrera del respeto por el entorno."
      },
      {
        id: "q-016-2",
        pregunta: "¿Qué consecuencia trae el desorden según la teoría?",
        opciones: [
          "Las autoridades intervienen automáticamente.",
          "Genera más desorden porque normaliza la falta de cuidado.",
          "La comunidad se organiza para reparar el daño."
        ],
        respuestaCorrecta: 1,
        feedback: "Correcto. El desorden visible funciona como una señal permisiva que normaliza el descuido y atrae más desorden."
      }
    ],
    paraSaberMas: 'Busca: "Teoría de las Ventanas Rotas de James Q. Wilson y George L. Kelling" o el libro "The Tipping Point" de Malcolm Gladwell.',
  },
  {
    id: "card-017",
    gancho: "¿Por qué los bancos de las plazas públicas son cada vez más incómodos y tienen divisiones en el medio?",
    esencia: "La Arquitectura Hostil es una tendencia de diseño urbano donde los espacios públicos se construyen deliberadamente para desalentar o prohibir ciertos comportamientos. Bancos con apoyabrazos intermedios para que la gente no se pueda acostar, pinches de metal debajo de los puentes para que no se instalen personas sin hogar, o luces azules en los baños públicos para que no se puedan ver las venas. Es el diseño utilizado como herramienta de control social e invisible.",
    datoCoctelero: "En algunas ciudades de Europa se instalaron bancos con sensores de peso que, si te sientas por más de un tiempo determinado, empiezan a disparar chorros de agua para obligarte a levantarte.",
    categoriaOculta: "Arquitectura y Urbanismo / Diseño Social",
    preguntas: [
      {
        id: "q-017-1",
        pregunta: "¿Cuál es el propósito de la Arquitectura Hostil según el texto?",
        opciones: [
          "Embellecer los espacios públicos con diseños modernos.",
          "Desalentar o prohibir ciertos comportamientos mediante el diseño.",
          "Reducir los costos de mantenimiento urbano."
        ],
        respuestaCorrecta: 1,
        feedback: "Correcto. La Arquitectura Hostil utiliza el diseño como herramienta de control social para disuadir comportamientos no deseados."
      },
      {
        id: "q-017-2",
        pregunta: "¿Qué innovación controvertida se menciona en algunos bancos europeos?",
        opciones: [
          "Bancos con calefacción que se activan en invierno.",
          "Bancos con sensores de peso que disparan chorros de agua.",
          "Bancos giratorios que cambian de dirección automáticamente."
        ],
        respuestaCorrecta: 1,
        feedback: "Correcto. Algunos bancos europeos incorporaron sensores que, al detectar una persona sentada por mucho tiempo, activan chorros de agua para desplazarla."
      }
    ],
    paraSaberMas: 'Busca: "Arquitectura Hostil o Diseño Urbano Defensivo (Hostile Architecture)" o el concepto de "Dispositivos de exclusión social urbana".',
  },
  {
    id: "card-018",
    gancho: "¿Por qué necesitas desesperadamente un lugar que no sea ni tu casa ni tu espacio de estudio/trabajo?",
    esencia: "El sociólogo Ray Oldenburg acuñó el concepto del 'Tercer Lugar'. El primer lugar es tu casa (vida privada). El segundo lugar es tu trabajo o universidad (vida productiva). El tercer lugar es ese espacio ancla de la vida comunitaria donde vas a relajarte, conversar y encontrarte con otros de forma voluntaria (un café de barrio, una plaza, un club social). La ausencia de un tercer lugar saludable deteriora drásticamente la salud mental y aumenta el aislamiento social.",
    datoCoctelero: "La cadena Starbucks basó todo su modelo de negocios multimillonario en esta teoría: no venden café, se venden a sí mismos como el 'Tercer Lugar' oficial del mundo moderno.",
    categoriaOculta: "Arquitectura y Urbanismo / Sociología Urbana",
    preguntas: [
      {
        id: "q-018-1",
        pregunta: "¿Qué representa el 'Tercer Lugar' según Ray Oldenburg?",
        opciones: [
          "El hogar y la vida privada.",
          "Un espacio de relajación y encuentro comunitario voluntario.",
          "El lugar de trabajo o estudio."
        ],
        respuestaCorrecta: 1,
        feedback: "Correcto. El Tercer Lugar es ese espacio fuera de casa y del trabajo donde la comunidad se reúne voluntariamente."
      },
      {
        id: "q-018-2",
        pregunta: "¿Qué ocurre cuando una persona carece de un tercer lugar saludable?",
        opciones: [
          "Se vuelve más productiva al estar siempre enfocada.",
          "Aumenta el aislamiento social y se deteriora la salud mental.",
          "Desarrolla mayor independencia personal."
        ],
        respuestaCorrecta: 1,
        feedback: "Correcto. Sin un tercer lugar, el aislamiento social se intensifica y la salud mental se deteriora significativamente."
      }
    ],
    paraSaberMas: 'Busca: "El Tercer Lugar (The Third Place) de Ray Oldenburg" o su libro "The Great Good Place".',
  },

  // ── Disciplina 3: Economía y Finanzas Conductuales ──
  {
    id: "card-005",
    gancho: "¿Por qué seguimos perdiendo tiempo en proyectos o relaciones que sabemos que no funcionan?",
    esencia: "Es la trampa mental que te obliga a seguir invirtiendo recursos en algo basándote únicamente en lo que ya gastaste en el pasado (tiempo, dinero, esfuerzo), en lugar de evaluar los beneficios futuros. Tu cerebro odia sentir que 'perdió' o que 'fracasó', así que prefiere seguir perdiendo con la esperanza de recuperar lo invertido.",
    datoCoctelero: "El avión supersónico Concorde fue un fracaso comercial absoluto desde el día uno, pero los gobiernos de Francia y Gran Bretaña siguieron financiándolo durante décadas solo porque les daba vergüenza admitir la millonaria inversión inicial perdida.",
    categoriaOculta: "Economía / Finanzas Conductuales",
    preguntas: [
      {
        id: "q-005-1",
        pregunta: "¿En qué se basa el Sesgo de Costo Hundido para seguir invirtiendo en algo?",
        opciones: [
          "En los beneficios futuros proyectados.",
          "En lo que ya se gastó en el pasado (tiempo, dinero, esfuerzo).",
          "En la opinión de los expertos del sector."
        ],
        respuestaCorrecta: 1,
        feedback: "Correcto. El sesgo de costo hundido mira al pasado (lo ya invertido) en lugar de evaluar racionalmente los beneficios futuros."
      },
      {
        id: "q-005-2",
        pregunta: "Según el texto, ¿por qué el cerebro opta por seguir perdiendo en lugar de abandonar?",
        opciones: [
          "Porque odia sentir que perdió o fracasó y prefiere seguir invirtiendo con esperanza.",
          "Porque el cerebro no es capaz de procesar pérdidas económicas.",
          "Porque siempre hay una alta probabilidad de recuperar la inversión."
        ],
        respuestaCorrecta: 0,
        feedback: "Correcto. El cerebro evade el dolor emocional de admitir una pérdida, prefiriendo la ilusión de que una inversión continua puede redimir el fracaso."
      }
    ],
    paraSaberMas: 'Busca: "Falacia del costo hundido (Sunk cost fallacy) de Hal Arkes y Catherine Blumer" o el concepto de "La falacia del Concorde en economía de proyectos".',
  },
  {
    id: "card-006",
    gancho: "¿Cómo el primer número que escuchas sabotea tu capacidad de juzgar el precio de las cosas?",
    esencia: "Cuando tomamos decisiones, el cerebro se apoya desproporcionadamente en la primera pieza de información que recibe (el 'ancla'). Si vas a comprar un auto y el vendedor te dice primero 'Este cuesta $20,000', aunque luego te lo baje a $15,000 y siga siendo carísimo, tu cerebro sentirá que es una ganga porque lo compara con el ancla de 20k.",
    datoCoctelero: "Cuando Steve Jobs presentó el primer iPad, puso en la pantalla gigante el número $999 mientras hablaba del precio esperado. Al final dijo: 'Lo lanzaremos a $499'. El público estalló en aplausos porque el ancla de $999 hizo que $500 pareciera un regalo.",
    categoriaOculta: "Economía / Finanzas Conductuales",
    preguntas: [
      {
        id: "q-006-1",
        pregunta: "¿Cómo define el texto al 'ancla' en el Efecto Anclaje?",
        opciones: [
          "La primera pieza de información que el cerebro usa como referencia desproporcionada.",
          "El precio final de un producto después de la negociación.",
          "La creencia irracional de que un producto caro es de mejor calidad."
        ],
        respuestaCorrecta: 0,
        feedback: "Correcto. El ancla es el primer dato que recibimos y condiciona todas las comparaciones posteriores, aunque ese primer valor sea arbitrario o exagerado."
      },
      {
        id: "q-006-2",
        pregunta: "¿Qué estrategia usó Steve Jobs al presentar el precio del primer iPad?",
        opciones: [
          "Mostró el precio real desde el principio sin generar expectativas.",
          "Puso un ancla de $999 en pantalla y luego anunció $499.",
          "Comparó el precio del iPad con el de una computadora portátil."
        ],
        respuestaCorrecta: 1,
        feedback: "Correcto. Jobs utilizó el anclaje mostrando primero $999 para que $499 pareciera una ganga, lo que desató aplausos del público."
      }
    ],
    paraSaberMas: 'Busca: "Heurística de anclaje y ajuste de Amos Tversky y Daniel Kahneman" o "Estrategias de fijación de precios psicológicos en lanzamientos tecnológicos".',
  },
  {
    id: "card-019",
    gancho: "¿Por qué comprar una sola prenda de ropa nueva suele arrastrarte a gastar una fortuna en accesorios que no necesitabas?",
    esencia: "El filósofo Denis Diderot recibió una gran cantidad de dinero y se compró una bata de seda roja hermosa. Pero al ponérsela, sintió que sus muebles, sus sillas y sus alfombras viejas no estaban a la altura de la elegancia de su nueva bata. Terminó gastando todo su dinero en cambiar los muebles para mantener la armonía. El Efecto Diderot demuestra que la compra de un objeto nuevo crea una espiral de consumo que te obliga a comprar más cosas para mantener la coherencia estética.",
    datoCoctelero: "Las marcas de tecnología como Apple explotan esto al máximo: te compras el iPhone, lo que te arrastra a comprar los AirPods para la compatibilidad, y luego el Apple Watch para cerrar el ecosistema.",
    categoriaOculta: "Economía / Finanzas Conductuales",
    preguntas: [
      {
        id: "q-019-1",
        pregunta: "¿Qué describe el Efecto Diderot?",
        opciones: [
          "La tendencia a comprar productos de lujo para alcanzar un estatus social superior.",
          "La espiral de consumo donde un objeto nuevo te obliga a comprar más para mantener coherencia estética.",
          "La decisión racional de invertir en objetos de calidad que duran más tiempo."
        ],
        respuestaCorrecta: 1,
        feedback: "Correcto. El Efecto Diderot describe cómo una compra inicial rompe la armonía de lo que ya posees, arrastrándote a comprar más para restaurarla."
      },
      {
        id: "q-019-2",
        pregunta: "¿Qué marca explota el Efecto Diderot según el dato coctelero?",
        opciones: [
          "Samsung con su ecosistema de electrodomésticos.",
          "Apple con iPhone, AirPods y Apple Watch.",
          "Sony con su gama de auriculares y parlantes."
        ],
        respuestaCorrecta: 1,
        feedback: "Correcto. Apple diseña su ecosistema para que cada compra arrastre a la siguiente: el iPhone te lleva a los AirPods y luego al Apple Watch."
      }
    ],
    paraSaberMas: 'Busca: "Efecto Diderot en el comportamiento del consumidor" o el ensayo original "Regrets on Parting with My Old Dressing Gown" de Denis Diderot.',
  },
  {
    id: "card-020",
    gancho: "¿Por qué tener demasiadas opciones disponibles nos hace sentir profundamente infelices?",
    esencia: "Lógica básica nos dice que a más opciones, más libertad y felicidad. Pero la psicología demostró lo contrario: cuando el número de opciones crece exponencialmente, nos paralizamos. Nos cuesta un mundo elegir y, si logramos elegir una, nos sentimos insatisfechos porque nos quedamos pensando en los beneficios de todas las opciones que dejamos pasar. Tener demasiadas opciones genera ansiedad por costo de oportunidad.",
    datoCoctelero: "En un famoso experimento, un supermercado puso una mesa con 24 sabores de mermelada y otra con solo 6 sabores. La mesa de 24 atrajo más miradas, pero la mesa de 6 sabores vendió un 900% más porque la gente no se paralizó al elegir.",
    categoriaOculta: "Economía / Finanzas Conductuales",
    preguntas: [
      {
        id: "q-020-1",
        pregunta: "¿Qué ocurre cuando el número de opciones crece exponencialmente según el texto?",
        opciones: [
          "Tomamos decisiones más informadas y acertadas.",
          "Nos paralizamos y sentimos insatisfacción por las opciones no elegidas.",
          "Aumenta nuestra felicidad y sensación de libertad."
        ],
        respuestaCorrecta: 1,
        feedback: "Correcto. El exceso de opciones genera parálisis decisoria e insatisfacción por el costo de oportunidad de lo que dejamos atrás."
      },
      {
        id: "q-020-2",
        pregunta: "¿Qué sentimiento genera tener demasiadas opciones según el texto?",
        opciones: [
          "Confianza en nuestra capacidad de elección.",
          "Ansiedad por costo de oportunidad.",
          "Indiferencia hacia todas las alternativas disponibles."
        ],
        respuestaCorrecta: 1,
        feedback: "Correcto. Cuantas más opciones dejamos atrás, más ansiedad sentimos por lo que podríamos haber elegido."
      }
    ],
    paraSaberMas: 'Busca: "La Paradoja de la Elección de Barry Schwartz" o "El experimento de las mermeladas de Sheena Iyengar".',
  },
  {
    id: "card-021",
    gancho: "¿Por qué nos duele el doble perder $100 dólares de lo que nos alegra ganar exactamente la misma cantidad?",
    esencia: "Los psicólogos Daniel Kahneman y Amos Tversky demostraron que, evolutivamente, los seres humanos estamos programados para evitar riesgos. El dolor psicológico de perder algo es cuantitativamente dos veces más intenso que el placer de ganarlo. Preferimos mantener lo que tenemos seguro antes que arriesgarnos a conseguir algo mejor.",
    datoCoctelero: "Esta es la mecánica exacta detrás de las pruebas gratis de 30 días de aplicaciones como Spotify o Amazon Prime: una vez que el producto 'ya es tuyo', tu aversión a perderlo hace que prefieras pagar la suscripción mensual antes de que te lo quiten.",
    categoriaOculta: "Economía / Finanzas Conductuales",
    preguntas: [
      {
        id: "q-021-1",
        pregunta: "¿Cuánto más intenso es el dolor de perder algo frente al placer de ganarlo?",
        opciones: [
          "Dos veces más intenso.",
          "Cinco veces más intenso.",
          "Exactamente igual de intenso."
        ],
        respuestaCorrecta: 0,
        feedback: "Correcto. La aversión a la pérdida demuestra que el dolor de perder es el doble de intenso que el placer de ganar."
      },
      {
        id: "q-021-2",
        pregunta: "¿Qué preferimos los humanos según la Aversión a la Pérdida?",
        opciones: [
          "Arriesgarnos para conseguir algo mejor.",
          "Mantener lo que tenemos seguro antes que arriesgarnos.",
          "Buscar nuevas oportunidades aunque impliquen pérdidas."
        ],
        respuestaCorrecta: 1,
        feedback: "Correcto. Evolutivamente estamos programados para priorizar la seguridad de lo que tenemos sobre el riesgo de buscar algo mejor."
      }
    ],
    paraSaberMas: 'Busca: "Teoría de las perspectivas (Prospect Theory) de Daniel Kahneman y Amos Tversky" o el sesgo de "Efecto Dotación (Endowment Effect)".',
  },
  {
    id: "card-022",
    gancho: "¿Por qué valoramos muchísimo más las cosas por el simple hecho de que las construimos nosotros mismos?",
    esencia: "El Efecto IKEA es un sesgo cognitivo en el cual los consumidores otorgan un valor desproporcionadamente alto a los productos que han ayudado a crear o armar. El esfuerzo invertido en el proceso se traduce en tu mente como un aumento del valor real del objeto, nublando tu capacidad de juzgar su calidad de forma objetiva.",
    datoCoctelero: "El efecto se descubrió cuando la empresa de pasteles en polvo Betty Crocker eliminó el huevo deshidratado de su receta, obligando a los compradores a agregar un huevo fresco ellos mismos. Las ventas estallaron, porque al batir el huevo, la gente sentía que 'realmente estaba cocinando' el pastel.",
    categoriaOculta: "Economía / Finanzas Conductuales",
    preguntas: [
      {
        id: "q-022-1",
        pregunta: "¿En qué consiste el Efecto IKEA?",
        opciones: [
          "En preferir productos de bajo costo frente a los de diseño exclusivo.",
          "En otorgar un valor desproporcionadamente alto a lo que hemos ayudado a crear.",
          "En comprar productos que requieren ensamblaje para ahorrar dinero."
        ],
        respuestaCorrecta: 1,
        feedback: "Correcto. El esfuerzo invertido al crear un objeto nubla nuestra capacidad de juzgar su valor real de forma objetiva."
      },
      {
        id: "q-022-2",
        pregunta: "¿Qué empresa descubrió el Efecto IKEA sin buscarlo?",
        opciones: [
          "IKEA, al diseñar sus muebles de ensamblaje sencillo.",
          "Betty Crocker, al eliminar el huevo deshidratado de su pastel en polvo.",
          "Apple, al lanzar el iPhone con ensamblaje modular."
        ],
        respuestaCorrecta: 1,
        feedback: "Correcto. Betty Crocker eliminó el huevo deshidratado para que los compradores agregaran un huevo fresco, y al sentir que 'cocinaban' de verdad, las ventas se dispararon."
      }
    ],
    paraSaberMas: 'Busca: "The IKEA Effect: When labor leads to love de Michael I. Norton, Daniel Mochon y Dan Ariely".',
  },

  // ── Disciplina 4: Odontología y Antropología Médica ──
  {
    id: "card-007",
    gancho: "¿Por qué los cráneos de nuestros ancestros de hace 10,000 años tienen dientes perfectos y nosotros necesitamos ortodoncia?",
    esencia: "Solemos pensar que las muelas de juicio dobladas y los dientes encimados son un problema genético evolutivo. No es así. Los antropólogos descubrieron que los humanos preindustriales tenían mandíbulas anchas y perfectas. El problema empezó con la invención de la comida blanda y procesada. Al no masticar cosas duras desde bebés, los músculos de la cara no se desarrollan y la mandíbula no crece lo suficiente para que entren todos los dientes.",
    datoCoctelero: "El dolor de las muelas de juicio es una enfermedad de la civilización moderna; a los neandertales les sobraba espacio en la boca para tener hasta una cuarta muela si querían.",
    categoriaOculta: "Odontología / Antropología Médica",
    preguntas: [
      {
        id: "q-007-1",
        pregunta: "Según el texto, ¿cuál es la verdadera causa de los dientes encimados y mandíbulas estrechas?",
        opciones: [
          "Una mutación genética evolutiva reciente.",
          "La invención de la comida blanda y procesada que no estimula el desarrollo mandibular.",
          "La falta de calcio en la dieta moderna."
        ],
        respuestaCorrecta: 1,
        feedback: "Correcto. Al no masticar alimentos duros desde la infancia, los músculos faciales no se desarrollan lo suficiente y la mandíbula no crece adecuadamente."
      },
      {
        id: "q-007-2",
        pregunta: "¿Cuántas muelas podían tener los neandertales según el dato coctelero?",
        opciones: [
          "Hasta una cuarta muela.",
          "Solo dos muelas en total.",
          "No tenían muelas de juicio."
        ],
        respuestaCorrecta: 0,
        feedback: "Correcto. Los neandertales tenían mandíbulas tan anchas que les sobraba espacio para una cuarta muela adicional."
      }
    ],
    paraSaberMas: 'Busca: "El libro \'Jaws: The Story of a Hidden Epidemic\' de Sandra Kahn y Paul R. Ehrlich" o el impacto de la "Hipótesis de la transición dietética en la oclusión dental".',
  },
  {
    id: "card-008",
    gancho: "¿Por qué lavarte los dientes inmediatamente después de comer puede estar destruyendo tu esmalte?",
    esencia: "Cuando consumes alimentos (especialmente frutas, café, vino o salsas), el pH de tu boca se vuelve ácido, lo que ablanda temporalmente la capa externa de tus dientes (el esmalte). Si te pasas el cepillo con fuerza justo en ese momento, no estás limpiando, estás lijando y desgastando tu propio esmalte dental debilitado.",
    datoCoctelero: "La saliva humana contiene iones de calcio y fosfato; es literalmente un líquido diseñado por la evolución para reparar tus dientes de forma constante durante el día.",
    categoriaOculta: "Odontología / Salud Diaria",
    preguntas: [
      {
        id: "q-008-1",
        pregunta: "¿Qué efecto tiene el consumo de ciertos alimentos en el pH de la boca?",
        opciones: [
          "Vuelve el pH alcalino, fortaleciendo el esmalte.",
          "Vuelve el pH ácido, ablandando temporalmente el esmalte.",
          "No tiene ningún efecto sobre el pH bucal."
        ],
        respuestaCorrecta: 1,
        feedback: "Correcto. Alimentos como frutas, café, vino o salsas acidifican el pH bucal, ablandando temporalmente la capa de esmalte dental."
      },
      {
        id: "q-008-2",
        pregunta: "¿Qué ocurre físicamente si te cepillas los dientes justo después de comer según el texto?",
        opciones: [
          "Estás lijando y desgastando el esmalte debilitado.",
          "Estás eliminando más placa bacteriana que en cualquier otro momento.",
          "Estás estimulando la producción de saliva protectora."
        ],
        respuestaCorrecta: 0,
        feedback: "Correcto. Cepillarse con el esmalte ablandado por el ácido equivale a lijar la superficie dental, causando desgaste en lugar de limpieza."
      }
    ],
    paraSaberMas: 'Busca: "Desmineralización del esmalte dental y ciclo de amortiguación (buffering) de la saliva" o el "Índice de erosión dental por bebidas ácidas".',
  },
  {
    id: "card-023",
    gancho: "¿Qué es realmente esa capa pastosa que sientes en los dientes cuando te despiertas por la mañana?",
    esencia: "No es 'resto de comida'. Se llama Biofilm o Placa Bacteriana, y es una ciudad microscópica ultracompleja y organizada de miles de millones de bacterias vivas. Estas bacterias se pegan al esmalte y construyen una matriz protectora (como un escudo de fuerza) que las protege de la saliva. Cuando consumes azúcar, estas bacterias la procesan y excretan ácido, que es lo que literalmente perfora el diente creando la caries.",
    datoCoctelero: "Si no te limpias los dientes por 24 horas, el biofilm empieza a absorber minerales de tu propia saliva y se endurece, convirtiéndose en 'Sarro', una estructura similar a la piedra que ya solo un odontólogo puede quitar con ultrasonido.",
    categoriaOculta: "Odontología / Microbiología Oral",
    preguntas: [
      {
        id: "q-023-1",
        pregunta: "¿Qué es el Biofilm según el texto?",
        opciones: [
          "Restos de comida acumulados en los dientes.",
          "Una ciudad microscópica de bacterias con una matriz protectora.",
          "Una capa de minerales que fortalece el esmalte dental."
        ],
        respuestaCorrecta: 1,
        feedback: "Correcto. El Biofilm es una comunidad organizada de bacterias protegida por una matriz que las resguarda de la saliva."
      },
      {
        id: "q-023-2",
        pregunta: "¿Cómo se produce la caries según el texto?",
        opciones: [
          "Por el desgaste mecánico del cepillado diario.",
          "Las bacterias procesan el azúcar y excretan ácido que perfora el diente.",
          "Por la falta de calcio en la dieta alimenticia."
        ],
        respuestaCorrecta: 1,
        feedback: "Correcto. Las bacterias del biofilm convierten el azúcar en ácido, y ese ácido es el que literalmente perfora el esmalte."
      }
    ],
    paraSaberMas: 'Busca: "Formación del Biofilm oral y matriz de exopolisacáridos" o la "Dinámica del Gráfico de Stephan (Curva de Stephan)" para entender cómo el azúcar baja el pH del esmalte.',
  },
  {
    id: "card-024",
    gancho: "¿Por qué pasar horas programando frente a la computadora puede ser la causa de tus dolores de cabeza por la mañana?",
    esencia: "El Bruxismo es el hábito involuntario de apretar o rechinar los dientes, generalmente de noche. En la sociedad moderna, está directamente relacionado con los picos de estrés, la ansiedad por sobrecarga de información y, críticamente, con la mala postura cervical. Cuando te tiras hacia adelante frente al monitor de tu PC, cambias el eje de gravedad de la cabeza, lo que obliga a los músculos de la mandíbula a contraerse para equilibrar el peso, activando el reflejo de apretar los dientes.",
    datoCoctelero: "La fuerza que puede ejercer la mandíbula humana al bruxar de noche, sin el control consciente del cerebro, puede superar los 80 kilos por centímetro cuadrado, suficiente para trizar tus propios dientes con el tiempo.",
    categoriaOculta: "Odontología / Salud y Postura",
    preguntas: [
      {
        id: "q-024-1",
        pregunta: "¿Qué relación existe entre la postura cervical y el bruxismo según el texto?",
        opciones: [
          "La mala postura cervical obliga a los músculos de la mandíbula a contraerse, activando el reflejo de apretar los dientes.",
          "La postura erguida frente al ordenador elimina por completo el bruxismo.",
          "El bruxismo es causado exclusivamente por factores genéticos hereditarios."
        ],
        respuestaCorrecta: 0,
        feedback: "Correcto. Inclinarse hacia adelante desplaza el eje de gravedad de la cabeza, forzando a los músculos mandibulares a contraerse y activando el bruxismo."
      },
      {
        id: "q-024-2",
        pregunta: "¿Qué fuerza puede ejercer la mandíbula humana al bruxar de noche?",
        opciones: [
          "Hasta 20 kilos por centímetro cuadrado.",
          "Más de 80 kilos por centímetro cuadrado.",
          "Entre 5 y 10 kilos por centímetro cuadrado."
        ],
        respuestaCorrecta: 1,
        feedback: "Correcto. La fuerza del bruxismo nocturno puede superar los 80 kg/cm², suficiente para trizar los dientes con el tiempo."
      }
    ],
    paraSaberMas: 'Busca: "Bruxismo de vigilia por estrés neuro-muscular" o la "Relación entre postura de cabeza adelantada (Forward Head Posture) y trastornos temporomandibulares (TTM)".',
  },
  {
    id: "card-025",
    gancho: "¿Por qué los médicos orientales y los odontólogos te piden siempre que saques la lengua para revisarla?",
    esencia: "La lengua es uno de los órganos más vascularizados del cuerpo y está cubierta por una mucosa altamente sensible a los cambios metabólicos. Una lengua saludable debe ser rosada y limpia. Si se pone blanca (saburra), indica acumulación de bacterias por deshidratación o mala digestión; si se pone roja brillante, puede indicar deficiencias críticas de vitamina B12 o hierro. La lengua funciona como un panel de control visual de tu salud interna.",
    datoCoctelero: "Las papilas gustativas de la lengua se regeneran por completo cada 10 a 14 días; estás estrenando 'sensores de sabor' nuevos constantemente durante el mes.",
    categoriaOculta: "Odontología / Diagnóstico Antropológico",
    preguntas: [
      {
        id: "q-025-1",
        pregunta: "¿Cómo debe ser una lengua saludable según el texto?",
        opciones: [
          "Rosada y limpia.",
          "Roja brillante.",
          "Blanca con saburra."
        ],
        respuestaCorrecta: 0,
        feedback: "Correcto. Una lengua sana es de color rosado y no presenta capas ni decoloraciones."
      },
      {
        id: "q-025-2",
        pregunta: "¿Qué puede indicar una lengua de color rojo brillante?",
        opciones: [
          "Acumulación de bacterias por deshidratación.",
          "Deficiencias críticas de vitamina B12 o hierro.",
          "Una digestión saludable y eficiente."
        ],
        respuestaCorrecta: 1,
        feedback: "Correcto. La lengua roja brillante es una señal de alerta que puede indicar deficiencias de vitamina B12 o hierro."
      }
    ],
    paraSaberMas: 'Busca: "Saburra lingual y diagnóstico clínico de la mucosa oral" o "Ciclo de renovación de las papilas gustativas corniculadas y fungiformes".',
  },
  {
    id: "card-026",
    gancho: "¿Cómo una infección en las encías puede aumentar significativamente el riesgo de sufrir un ataque cardíaco?",
    esencia: "La boca no está aislada del resto del cuerpo. Cuando tienes las encías inflamadas y sangrantes (Periodontitis), las bacterias de la boca rompen los capilares sanguíneos y entran directamente al torrente circulatorio. Estas bacterias viajan por tus venas y arterias, adhiriéndose a las placas de grasa del corazón y acelerando el proceso de obstrucción arterial (arterioesclerosis).",
    datoCoctelero: "Estudios médicos demostraron que las personas con enfermedad periodontal severa tienen hasta el doble de probabilidades de sufrir enfermedades coronarias fatales que aquellas con bocas sanas.",
    categoriaOculta: "Odontología / Medicina Sistémica",
    preguntas: [
      {
        id: "q-026-1",
        pregunta: "¿Qué ocurre cuando las bacterias de la boca ingresan al torrente sanguíneo?",
        opciones: [
          "Son eliminadas por el sistema inmunológico sin consecuencias.",
          "Se adhieren a las placas de grasa del corazón acelerando la obstrucción arterial.",
          "Se acumulan en los riñones causando infecciones urinarias."
        ],
        respuestaCorrecta: 1,
        feedback: "Correcto. Las bacterias viajan por el torrente circulatorio hasta el corazón, donde aceleran el proceso de arterioesclerosis."
      },
      {
        id: "q-026-2",
        pregunta: "¿Cuánto mayor es el riesgo de enfermedades coronarias en personas con periodontitis severa?",
        opciones: [
          "El doble de probabilidades.",
          "Un 10% más de probabilidades.",
          "El triple de probabilidades."
        ],
        respuestaCorrecta: 0,
        feedback: "Correcto. Los estudios muestran que la periodontitis severa duplica el riesgo de enfermedades coronarias fatales."
      }
    ],
    paraSaberMas: 'Busca: "Medicina Periodontal y la vía de bacteriemia sistémica" o la relación entre "Porphyromonas gingivalis y la aterosclerosis cardiovascular".',
  },

  // ── Disciplina 5: Astrofísica y Ciencias del Espacio ──
  {
    id: "card-009",
    gancho: "¿Qué cambio cognitivo radical le ocurre a los astronautas cuando ven la Tierra desde el espacio?",
    esencia: "El Overview Effect es un cambio cognitivo documentado que experimentan casi todos los astronautas al mirar la Tierra flotando en la nada. Describen una sensación abrumadora de interconexión, donde las fronteras políticas desaparecen, los problemas cotidianos parecen ridículamente diminutos y surge un profundo instinto de protección global.",
    datoCoctelero: "El astronauta Edgar Mitchell dijo: 'Desde la Luna, la política internacional parece tan mezquina. Dan ganas de agarrar a un político del cuello, llevarlo a un cuarto de millón de millas de distancia y decirle: Mira eso, hijo de puta'.",
    categoriaOculta: "Astrofísica / Psicología Espacial",
    preguntas: [
      {
        id: "q-009-1",
        pregunta: "¿Qué describe el Overview Effect según el texto?",
        opciones: [
          "La sensación de vértigo al mirar hacia abajo desde una gran altura.",
          "Un cambio cognitivo con sensación de interconexión donde las fronteras desaparecen y surge protección global.",
          "La capacidad de ver toda la superficie terrestre en detalle sin necesidad de telescopio."
        ],
        respuestaCorrecta: 1,
        feedback: "Correcto. El Overview Effect es una transformación cognitiva que disuelve las divisiones artificiales y despierta un instinto de cuidado del planeta."
      },
      {
        id: "q-009-2",
        pregunta: "¿Qué dijo el astronauta Edgar Mitchell sobre la política al ver la Tierra desde la Luna?",
        opciones: [
          "Que la política es el motor más noble de la humanidad.",
          "Que la política internacional parece mezquina desde el espacio.",
          "Que los políticos deberían viajar al espacio para inspirarse."
        ],
        respuestaCorrecta: 1,
        feedback: "Correcto. Mitchell expresó que desde la Luna la política internacional se ve mezquina, y deseaba mostrarles la Tierra a los políticos para cambiar su perspectiva."
      }
    ],
    paraSaberMas: 'Busca: "The Overview Effect: Space Exploration and Human Evolution de Frank White" o el concepto de "Trascendencia y asombro en la psicología espacial".',
  },
  {
    id: "card-010",
    gancho: "¿Por qué los relojes de los satélites GPS envejecen más rápido que el reloj de tu celular?",
    esencia: "Según la teoría de la Relatividad de Einstein, el tiempo no es fijo: corre más lento cuanto más rápido te mueves o cuanto más cerca estás de un objeto con mucha gravedad (como la Tierra). Los satélites de GPS están lejos de la gravedad terrestre y se mueven a miles de km/h, por lo que para ellos el tiempo pasa 38 microsegundos más rápido por día que para nosotros en la superficie.",
    datoCoctelero: "Si tuvieras un hermano gemelo astronauta que viaja al espacio a velocidades cercanas a la de la luz y regresa en 5 años, cuando vuelva tú serías considerablemente más vieja que él.",
    categoriaOculta: "Astrofísica / Física Relativista",
    preguntas: [
      {
        id: "q-010-1",
        pregunta: "¿Qué dice la teoría de la relatividad sobre el tiempo según el texto?",
        opciones: [
          "El tiempo es fijo e inmutable en todo el universo.",
          "El tiempo corre más lento cuanto más rápido te mueves o más cerca estás de un objeto con mucha gravedad.",
          "El tiempo solo existe como una construcción mental humana."
        ],
        respuestaCorrecta: 1,
        feedback: "Correcto. La relatividad demuestra que el tiempo es elástico: la velocidad y la gravedad alteran su flujo."
      },
      {
        id: "q-010-2",
        pregunta: "¿Cuánto más rápido pasa el tiempo para los satélites GPS por día en comparación con la superficie terrestre?",
        opciones: [
          "38 microsegundos.",
          "38 milisegundos.",
          "38 segundos."
        ],
        respuestaCorrecta: 0,
        feedback: "Correcto. Son 38 microsegundos por día. Parece insignificante, pero sin corregirlo, Google Maps perdería 11 km de precisión diaria."
      }
    ],
    paraSaberMas: 'Busca: "Efectos relativistas y corrección de tiempo en el sistema GPS (Relatividad Especial y General)" o el experimento mental de "La paradoja de los gemelos de Einstein".',
  },
  {
    id: "card-027",
    gancho: "¿Por qué la Tierra está a la distancia perfecta del Sol para que tú puedas estar viva hoy?",
    esencia: "En astrofísica, la Zona de Habitabilidad (coloquialmente llamada 'Zona Ricitos de Oro') es la región alrededor de una estrella donde la temperatura es 'ni muy caliente ni muy fría'. Si un planeta está muy cerca (como Venus), el agua se evapora; si está muy lejos (como Marte), el agua se congela. La Tierra está en el punto exacto donde el agua puede existir en estado líquido, el elemento base para construir la sintaxis de la vida orgánica.",
    datoCoctelero: "La NASA busca planetas extrasolares enfocando sus telescopios exclusivamente en las Zonas Ricitos de Oro de otras estrellas; ya se han descubierto miles de candidatos potenciales.",
    categoriaOculta: "Astrofísica / Astrobiología",
    preguntas: [
      {
        id: "q-027-1",
        pregunta: "¿Qué es la Zona Ricitos de Oro en astrofísica?",
        opciones: [
          "La región alrededor de una estrella donde la temperatura permite agua líquida.",
          "El punto más cercano a una estrella donde puede existir vida.",
          "La órbita donde los planetas tienen una atmósfera respirable."
        ],
        respuestaCorrecta: 0,
        feedback: "Correcto. La Zona de Habitabilidad es la región orbital donde las temperaturas permiten la existencia de agua en estado líquido."
      },
      {
        id: "q-027-2",
        pregunta: "¿Qué buscan los telescopios de la NASA en otras estrellas?",
        opciones: [
          "Planetas con atmósferas de oxígeno puro.",
          "Exoplanetas en las Zonas Ricitos de Oro de otras estrellas.",
          "Señales de radio de civilizaciones extraterrestres."
        ],
        respuestaCorrecta: 1,
        feedback: "Correcto. La NASA enfoca sus telescopios en las Zonas Ricitos de Oro de otras estrellas y ya ha descubierto miles de candidatos potenciales."
      }
    ],
    paraSaberMas: 'Busca: "Zona de Habitabilidad Estelar (Circumstellar Habitable Zone)" o los "Criterios de exoplanetas habitables en misiones de la NASA".',
  },
  {
    id: "card-028",
    gancho: "Si el universo tiene infinitas estrellas, ¿por qué el cielo nocturno es completamente negro y no brilla con luz cegadora?",
    esencia: "Si el universo fuera infinito y estático, mires a donde mires en el cielo nocturno deberías toparle con la luz de una estrella, por lo que la noche debería ser tan brillante como el día. La paradoja se resuelve porque el universo no es estático: se está expandiendo constantemente y tiene un inicio en el tiempo (el Big Bang). La luz de las estrellas más lejanas aún no ha tenido tiempo físico de viajar hasta nosotros desde el inicio del universo, y la expansión estira tanto las ondas de luz que se vuelven invisibles al ojo humano.",
    datoCoctelero: "Debido a este estiramiento de la luz por la expansión del universo (efecto Doppler espacial), si tuviéramos ojos capaces de ver la radiación infrarroja, el cielo nocturno brillaría por completo con el eco remanente del Big Bang.",
    categoriaOculta: "Astrofísica / Cosmología Básica",
    preguntas: [
      {
        id: "q-028-1",
        pregunta: "¿Por qué el cielo nocturno es negro según la resolución de la Paradoja de Olbers?",
        opciones: [
          "Porque el universo es finito y tiene un borde definido.",
          "Porque el universo se expande y tiene un inicio, y la luz lejana no ha tenido tiempo de llegar.",
          "Porque las estrellas lejanas son demasiado débiles para ser vistas por el ojo humano."
        ],
        respuestaCorrecta: 1,
        feedback: "Correcto. La expansión del universo y su origen en el Big Bang explican que la luz de las estrellas más distantes aún no haya llegado hasta nosotros."
      },
      {
        id: "q-028-2",
        pregunta: "¿Qué tipo de radiación llenaría el cielo nocturno si nuestros ojos pudieran verla?",
        opciones: [
          "Radiación ultravioleta.",
          "Radiación infrarroja, el eco remanente del Big Bang.",
          "Rayos gamma de agujeros negros."
        ],
        respuestaCorrecta: 1,
        feedback: "Correcto. La expansión del universo estira la luz de las primeras estrellas hasta convertirla en radiación infrarroja, un eco del Big Bang."
      }
    ],
    paraSaberMas: 'Busca: "Paradoja de Olbers o paradoja del cielo oscuro" o el concepto de "Corrimiento al rojo cosmológico (Redshift)".',
  },
  {
    id: "card-029",
    gancho: "¿Cómo un simple tornillo flotando en el espacio podría destruir el internet de todo el planeta Tierra?",
    esencia: "Hay millones de pedazos de satélites viejos y cohetes destruidos orbitando la Tierra a velocidades de más de 28,000 km/h. A esa velocidad, una pequeña tuerca tiene la energía de impacto de una granada de mano. El Síndrome de Kessler es un escenario catastrófico donde un choque entre dos satélites genera una nube de escombros que choca con otros satélites, disparando una reacción en cadena destructiva que destruiría toda nuestra red de comunicaciones en órbita.",
    datoCoctelero: "En 2021, la Estación Espacial Internacional tuvo que realizar una maniobra de emergencia para esquivar un fragmento de basura espacial del tamaño de una moneda que iba directo a perforar el módulo de los astronautas.",
    categoriaOculta: "Astrofísica / Ingeniería Orbital",
    preguntas: [
      {
        id: "q-029-1",
        pregunta: "¿Qué describe el Síndrome de Kessler?",
        opciones: [
          "La caída controlada de satélites obsoletos hacia la atmósfera terrestre.",
          "Una reacción en cadena destructiva donde escombros chocan con más satélites.",
          "El desgaste natural de los paneles solares por radiación espacial."
        ],
        respuestaCorrecta: 1,
        feedback: "Correcto. El Síndrome de Kessler es una reacción en cadena de colisiones que podría destruir toda la infraestructura orbital de comunicaciones."
      },
      {
        id: "q-029-2",
        pregunta: "¿Qué tuvo que esquivar la Estación Espacial Internacional en 2021?",
        opciones: [
          "Un satélite fuera de control del tamaño de un auto.",
          "Un fragmento de basura espacial del tamaño de una moneda.",
          "Un meteorito del tamaño de una pelota de béisbol."
        ],
        respuestaCorrecta: 1,
        feedback: "Correcto. La EEI realizó una maniobra de emergencia para evitar un fragmento del tamaño de una moneda que iba directo a perforar el módulo de los astronautas."
      }
    ],
    paraSaberMas: 'Busca: "Síndrome de Kessler de Donald J. Kessler (NASA)" o el problema de la "Cascada de colisiones en órbita baja terrestre (LEO)".',
  },
  {
    id: "card-030",
    gancho: "¿Por qué los átomos de hierro que corren por tu sangre nacieron en la explosión de una estrella moribunda?",
    esencia: "Tras el Big Bang, el universo solo tenía hidrógeno y helio. Todos los demás elementos químicos pesados de la tabla periódica (el carbono de tus células, el calcio de tus dientes, el hierro de tu sangre y el silicio de los procesadores de tu PC) se cocinaron exclusivamente en el núcleo de estrellas gigantes mediante fusión nuclear. Cuando estas estrellas agotaron su combustible, explotaron en forma de Supernovas, sembrando el universo con estos elementos que luego se agruparon para formar la Tierra y a nosotros mismos.",
    datoCoctelero: "El divulgador Carl Sagan popularizó la icónica frase que resume perfectamente la química del universo: 'Somos el medio para que el cosmos se conozca a sí mismo. Estamos hechos de polvo de estrellas'.",
    categoriaOculta: "Astrofísica / Química Cósmica",
    preguntas: [
      {
        id: "q-030-1",
        pregunta: "¿De dónde provienen los elementos pesados como el carbono y el hierro?",
        opciones: [
          "Se formaron durante el Big Bang junto con el hidrógeno y el helio.",
          "Se cocinaron en el núcleo de estrellas gigantes y fueron dispersados por supernovas.",
          "Fueron creados por procesos químicos en la atmósfera terrestre primitiva."
        ],
        respuestaCorrecta: 1,
        feedback: "Correcto. Todos los elementos más pesados que el helio se forjan en el interior de las estrellas y se dispersan al explotar como supernovas."
      },
      {
        id: "q-030-2",
        pregunta: "¿Qué elementos existían después del Big Bang según el texto?",
        opciones: [
          "Solo hidrógeno y helio.",
          "Todos los elementos de la tabla periódica.",
          "Hidrógeno, helio y carbono."
        ],
        respuestaCorrecta: 0,
        feedback: "Correcto. El Big Bang produjo casi exclusivamente hidrógeno y helio; el resto de elementos se formaron después en las estrellas."
      }
    ],
    paraSaberMas: 'Busca: "Nucleosíntesis estelar y evolución galáctica" o el libro y serie "Cosmos" de Carl Sagan.',
  }
];
