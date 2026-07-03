/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { LeadershipPrinciple } from "../types";

export const AMAZON_PRINCIPLES: LeadershipPrinciple[] = [
  {
    id: 0,
    enName: "Customer Obsession",
    esName: "Obsesión por el Cliente",
    guardianName: "Tricy",
    dinoType: "tricy",
    dinoColor: "#F6B2B2",
    description: "Los guardianes comienzan con las necesidades de los habitantes de la isla y trabajan hacia atrás de forma obsesiva para ganarse su confianza.",
    narrativeMission: "Una violenta tormenta gélida está por llegar a las praderas. Tricy debe decidir cómo distribuir el fuego protector para resguardar a las crías más jóvenes y vulnerables de la comarca. ¿Qué acción decide tomar?",
    options: [
      {
        text: "Almacenar el fuego en la Fortaleza principal de los líderes adultos para garantizar la defensa externa primero.",
        isCorrect: false,
        outcome: "¡Oh, no! Las crías pasaron frío durante la tormenta. Los guardianes perdieron la confianza en tu liderazgo."
      },
      {
        text: "Diseñar un sistema de distribución rápido llevando brasas calientes directamente a los nidos vulnerables antes de que empeore el clima.",
        isCorrect: true,
        outcome: "¡Brillante! Todas las crías estuvieron a salvo y abrigadas. La comarca celebra tu enfoque obsesivo en proteger a los más necesitados."
      },
      {
        text: "Esperar a que el consejo de sabios debata las porciones de carbón al día siguiente.",
        isCorrect: false,
        outcome: "¡Demasiado tarde! La tormenta azotó la comarca antes del debate y se apagaron las brasas sagradas."
      }
    ],
    lessonSteps: [
      {
        title: "¿Qué es la Obsesión por el Cliente?",
        desc: "Consiste en comenzar cada decisión o aventura pensando en el habitante final de la isla y organizar todo el trabajo hacia atrás. El bienestar de los comensales es el centro de gravedad.",
        example: "Tricy prioriza el calor de las crías porque son quienes tienen mayores necesidades de atención en la comarca."
      },
      {
        title: "Caso de Estudio y Enfoque Real",
        desc: "Correcto: Optimizar el tiempo de respuesta de tu herramienta basándote directamente en las dificultades de tus compañeros de aventura.<br>Incorrecto: Construir un artefacto súper complejo que nadie pidió solo porque te pareció divertido.",
        example: "Escuchar activamente las necesidades de la comarca en lugar de asumir lo que necesitan."
      }
    ],
    interviewQuestion: "Cuéntame sobre una ocasión en la que fuiste más allá de tu deber para resolver un problema de un compañero o habitante de tu comarca. ¿Cuál era el problema y qué hiciste?",
    en: "Customer Obsession",
    es: "Obsesión por el Cliente",
    concept_simple: "Todo lo que diseñes o decidas debe empezar pensando en qué le duele o qué necesita la persona real que usará tu trabajo. No inventes cosas complejas solo porque a ti te gustan; primero atiende a tu habitante.",
    en_pocas_palabras: "El habitante de la isla es el sol alrededor del cual gira toda tu aventura.",
    historia_dinosaurio: "Una fuerte helada amenaza los pastizales de la isla. Nuestra triceratops guardiana Tricy se da cuenta de que las crías pequeñas tienen frío. En lugar de guardar el carbón en la Fortaleza de los líderes, Tricy diseña un trineo de distribución rápida para llevar brasas calientes directamente a cada nido infantil.",
    ejemplo_dinosaurios: {
      decision_correcta: "Llevar la comida y brasas calientes directo a los nidos vulnerables de las crías.",
      decision_incorrecta: "Discutir en una mesa de sabios por tres días qué tipo de fruta les gusta más mientras los nidos se congelan."
    },
    aplicacion_laboral: "Si los usuarios de tu herramienta se quejan de que el botón principal falla, dejas de lado la nueva función vistosa que estabas programando para sentarte a corregir ese botón de inmediato.",
    ejemplo_vida_diaria: "Cuando planeas una cena para tus compañeros, les preguntas si alguno tiene alergias o restricciones antes de comprar los ingredientes, en lugar de cocinar solo lo que a ti te gusta.",
    resumen_final: {
      hacer: "Empieza investigando qué necesita tu compañero o habitante real y planifica hacia atrás.",
      evitar: "Asumir que sabes lo que la comarca quiere sin haber hablado nunca con ellos.",
      recordar: "La confianza de tus aventureros se gana con mil buenas acciones y se pierde con un solo descuido."
    },
    definicion_formal_amazon: "Leaders start with the customer and work backwards. They work vigorously to earn and keep customer trust. Although leaders pay attention to competitors, they obsess over customers.",
    actividad_inmediata: {
      pregunta: "¿Cuál es la mejor manera de empezar una nueva misión según la obsesión por el habitante?",
      opcion_a: {
        texto: "Preguntar a los habitantes reales qué problemas tienen hoy y construir la solución desde ahí.",
        correcta: true,
        feedback: "¡Exacto! Así es como aseguras que tu esfuerzo realmente sirva para algo y resuelva un problema real."
      },
      opcion_b: {
        texto: "Escribir código súper complejo con herramientas de moda para impresionar a tus colegas guardianes.",
        correcta: false,
        feedback: "¡Cuidado! A los habitantes no les importa qué herramienta usas, sino si les resuelves la vida o no."
      },
      opcion_c: {
        texto: "Esperar a ver qué hace la isla rival para copiar exactamente su diseño de cabañas.",
        correcta: false,
        feedback: "Copiar te mantiene atrás. Es mejor obsesionarse con tus propios habitantes que preocuparse de la competencia."
      }
    }
  },
  {
    id: 1,
    enName: "Ownership",
    esName: "Sentido de Propiedad",
    guardianName: "Rex",
    dinoType: "rex",
    dinoColor: "#FFA45C",
    description: "Los guardianes son dueños del destino de la isla. Piensan a largo plazo y nunca sacrifican la Fortaleza por triunfos efímeros.",
    narrativeMission: "El gran puente de piedra que conecta las regiones de la isla se está agrietando de forma alarmante. Rex nota el daño pero no es la 'zona de patrulla' asignada a su propia manada. ¿Qué hace?",
    options: [
      {
        text: "Ignorar el puente para no invadir áreas ajenas ni retrasar sus tareas personales de recolección.",
        isCorrect: false,
        outcome: "¡Peligro! El puente colapsó días después dejando a la mitad de la isla aislada de los refugios seguros."
      },
      {
        text: "Detenerse inmediatamente, recolectar madera de pino fuerte de la zona y reparar las grietas principales antes de continuar.",
        isCorrect: true,
        outcome: "¡Estupendo! Rex actuó como verdadero dueño de la isla, asegurando que el puente resistiera para beneficio de todas las comarcas."
      },
      {
        text: "Escribir un reporte en una tablilla de arcilla y esperar a que el consejo de vigías se encargue en su próximo turno lunar.",
        isCorrect: false,
        outcome: "El trámite tomó demasiado tiempo en el consejo, tiempo suficiente para que el puente se volviera completamente intransitable."
      }
    ],
    lessonSteps: [
      {
        title: "¿Qué es el Sentido de Propiedad?",
        desc: "Los guardianes piensan a largo plazo. Actúan en beneficio de toda la comarca y de todos sus aliados, sin limitarse a su propio rol. Nunca dicen 'ese no es mi trabajo'.",
        example: "Rex repara el puente común porque comprende que el colapso del mismo afectará el suministro de recursos de toda la comarca."
      },
      {
        title: "Caso de Estudio y Enfoque Real",
        desc: "Correcto: Corregir un error crítico en el sistema de seguridad apenas lo descubres, aunque no lo haya programado tu equipo directo.<br>Incorrecto: Ignorar alertas de servidores caídos durante tu fin de semana porque consideras que le toca al guardia de turno.",
        example: "Hacerte responsable del éxito global y no solo de tu pequeña porción de código."
      }
    ],
    interviewQuestion: "Cuéntame sobre una vez que asumiste la responsabilidad de un problema fuera de tu área de responsabilidad directa en tu comarca. ¿Por qué lo hiciste y cómo lo resolviste?",
    en: "Ownership",
    es: "Sentido de Propiedad",
    concept_simple: "Actúa como si fueras el dueño de todo el proyecto. No te limites a cumplir con tu pequeña tarea asignada; si ves algo roto en el camino de la aventura, hazte cargo aunque nadie te lo pida.",
    en_pocas_palabras: "Nunca digas 'ese no es mi trabajo'.",
    historia_dinosaurio: "Nuestros valles están conectados por un viejo puente de troncos que empieza a crujir peligrosamente. Aunque ese puente no está en la zona asignada a Rex, él decide detener su marcha, buscar madera resistente y reparar las grietas en vez de mirar hacia otro lado.",
    ejemplo_dinosaurios: {
      decision_correcta: "Detenerse a arreglar el puente común para que no se caiga mañana.",
      decision_incorrecta: "Cruzar rápido y decir 'que lo repare la comarca vecina, yo solo vengo de paso'."
    },
    aplicacion_laboral: "Si encuentras una falla de seguridad en el sistema de cobro, la reportas y ayudas a solucionarla aunque no seas parte del equipo de seguridad informática.",
    ejemplo_vida_diaria: "Si ves que el tacho de basura de la cocina de tu departamento compartido está lleno, lo vacías tú mismo en vez de esperar a que sea el turno de otro.",
    resumen_final: {
      hacer: "Piensa a largo plazo y defiende el bien de todo el equipo de aventura.",
      evitar: "Poner excusas o decir que un problema no te corresponde porque no está en tus tareas diarias.",
      recordar: "Un verdadero guardián asume la responsabilidad de dejar las cosas mejor de como las encontró."
    },
    definicion_formal_amazon: "Leaders are owners. They think long term and don’t sacrifice long-term value for short-term results. They act on behalf of the entire company, beyond just their own team. They never say 'that’s not my job.'",
    actividad_inmediata: {
      pregunta: "Descubres un error grave en la base de datos que está afectando a los habitantes, pero tú estás en el equipo de diseño visual. ¿Qué haces?",
      opcion_a: {
        texto: "Ignorarlo porque tu trabajo es el diseño y no quieres interferir con los programadores.",
        correcta: false,
        feedback: "Si el barco se hunde, no importa si tu camarote está limpio. Todos perdemos."
      },
      opcion_b: {
        texto: "Avisar de inmediato al equipo responsable, aportar los detalles que viste y ofrecer tu ayuda para coordinar la solución.",
        correcta: true,
        feedback: "¡Excelente! Eso demuestra verdadero sentido de propiedad y compromiso con el aliado final."
      },
      opcion_c: {
        texto: "Esperar a que el aliado se queje formalmente por los canales de soporte oficiales.",
        correcta: false,
        feedback: "No esperes a que el problema explote. Actúa de forma proactiva como dueño del producto."
      }
    }
  },
  {
    id: 2,
    enName: "Invent and Simplify",
    esName: "Inventar y Simplificar",
    guardianName: "Ptero",
    dinoType: "ptero",
    dinoColor: "#D1D5FF",
    description: "Los guardianes esperan y exigen innovación e invención de sus equipos, y siempre encuentran formas de simplificar.",
    narrativeMission: "Las cuevas de agua caliente de la comarca están bloqueadas por toneladas de rocas basálticas. La manada necesita canalizar el vapor para evitar una erupción, pero la maquinaria antigua es demasiado compleja de operar bajo presión. ¿Qué inventa Ptero?",
    options: [
      {
        text: "Construir una máquina de vapor masiva con 50 engranajes de bronce que requiere semanas para ensamblar.",
        isCorrect: false,
        outcome: "¡Fracaso! La presión acumulada rompió la máquina antes de terminar de ensamblarla."
      },
      {
        text: "Utilizar un canal simple de bambú y aire para aliviar la presión de inmediato de forma ingeniosa y ágil.",
        isCorrect: true,
        outcome: "¡Brillante! El vapor se liberó de forma segura y sencilla, salvando las tierras de la comarca."
      },
      {
        text: "Pedirle a los dinosaurios que soplaren el vapor manualmente con grandes hojas de palmeras.",
        isCorrect: false,
        outcome: "¡Ineficiente! El vapor era demasiado caliente y la manada se retiró cansada."
      }
    ],
    lessonSteps: [
      {
        title: "La Filosofía de la Invención",
        desc: "Inventar soluciones creativas no requiere complicar los sistemas. El verdadero arte está en simplificar los flujos para que requieran menos energía.",
        example: "Ptero prefiere el bambú porque es abundante, ligero y fácil de reemplazar si se agrieta."
      },
      {
        title: "Evitar la Complejidad",
        desc: "Correcto: Reducir un formulario de 10 pasos a solo 2 clics sencillos para el usuario final.<br>Incorrecto: Añadir más niveles de menú para que el sistema parezca más inteligente.",
        example: "Haz que lo complejo parezca intuitivo y sencillo."
      }
    ],
    interviewQuestion: "Cuéntame sobre una ocasión en la que inventaste una forma más simple de resolver un problema difícil en tu proyecto. ¿Cómo lo lograste?",
    en: "Invent and Simplify",
    es: "Inventar y Simplificar",
    concept_simple: "No busques soluciones complejas para impresionar. La mejor idea es siempre la más simple, aquella que requiere menos recursos y pasos para completarse con éxito.",
    en_pocas_palabras: "La sencillez es la máxima sofisticación en tu aventura.",
    historia_dinosaurio: "Las cuevas sagradas corrían peligro de estallar por la presión del vapor. Ptero, en lugar de importar engranajes de metal pesado de otras tierras, talló conductos huecos de bambú local para redirigir el aire, liberando la presión en minutos.",
    ejemplo_dinosaurios: {
      decision_correcta: "Canalizar el vapor con tallos huecos de bambú del lugar.",
      decision_incorrecta: "Comenzar un proyecto de minería de hierro de tres meses para fundir tubos."
    },
    aplicacion_laboral: "En lugar de escribir un manual de 100 páginas para usar un software, creas una guía rápida de un solo folio con capturas de pantalla claras.",
    ejemplo_vida_diaria: "Para organizar tus llaves o cables, usas simples cintas de colores en lugar de comprar organizadores electrónicos costosos.",
    resumen_final: {
      hacer: "Busca la manera más rápida y limpia de resolver el problema principal.",
      evitar: "Sobrediseñar sistemas o agregar pasos innecesarios a tus procesos cotidianos.",
      recordar: "Un sistema complejo que funciona casi siempre proviene de un sistema simple que ya funcionaba."
    },
    definicion_formal_amazon: "Leaders expect and require innovation and invention from their teams and always find ways to simplify. They are externally aware, look for new ideas from everywhere, and are not limited by 'not invented here.'",
    actividad_inmediata: {
      pregunta: "¿Qué significa simplificar en un flujo de trabajo diario?",
      opcion_a: {
        texto: "Identificar pasos repetitivos y eliminarlos o automatizarlos con la herramienta más directa posible.",
        correcta: true,
        feedback: "¡Excelente! Eso ahorra tiempo valioso y reduce la posibilidad de errores."
      },
      opcion_b: {
        texto: "Dejar de hacer las tareas importantes para que el trabajo parezca más rápido.",
        correcta: false,
        feedback: "Cuidado, simplificar no significa abandonar la calidad o los compromisos clave."
      },
      opcion_c: {
        texto: "Dividir cada tarea simple en cinco subtareas para llenar de reportes a tus líderes.",
        correcta: false,
        feedback: "Eso es burocracia, lo opuesto a simplificar y agilizar."
      }
    }
  },
  {
    id: 3,
    enName: "Are Right, A Lot",
    esName: "Tienen Razón, en su Mayoría",
    guardianName: "Allo",
    dinoType: "allo",
    dinoColor: "#9CD582",
    description: "Los líderes tienen buen instinto y criterio. Buscan diversas perspectivas y trabajan para desmentir sus propias creencias.",
    narrativeMission: "Los vientos del norte indican que un deslave ocurrirá en la ladera este, pero la manada insiste en que es seguro acampar allí porque siempre ha sido un sitio cálido. ¿Qué hace Allo para convencerlos?",
    options: [
      {
        text: "Rugir fuerte para forzar a todos a evacuar mediante la intimidación y el miedo.",
        isCorrect: false,
        outcome: "La manada huyó dispersa y con rencor, perdiendo el respeto por Allo."
      },
      {
        text: "Recopilar datos del suelo agrietado, escuchar las dudas de los demás e invalidar sus propias suposiciones antes de dar una orden clara con hechos.",
        isCorrect: true,
        outcome: "¡Excelente decisión! La manada comprendió el peligro, confió en Allo y se trasladó de forma segura antes de que cayera la ladera."
      },
      {
        text: "Esperar a que caiga la primera roca para demostrar con hechos que él tenía la razón.",
        isCorrect: false,
        outcome: "¡Catástrofe! Varios nidos sufrieron daños graves antes de poder reaccionar."
      }
    ],
    lessonSteps: [
      {
        title: "Criterio y Sabiduría",
        desc: "Tener razón en su mayoría no significa ser terco. Significa buscar activamente desmentir tus propios sesgos analizando datos y escuchando con atención.",
        example: "Allo analiza la humedad del suelo y consulta con los vigilantes del aire antes de actuar."
      },
      {
        title: "Escucha Activa de Desacuerdos",
        desc: "Correcto: Cambiar de opinión cuando un compañero te demuestra con datos que tu diseño original tiene una falla.<br>Incorrecto: Defender tu idea a toda costa solo porque tú la propusiste primero.",
        example: "Tu criterio mejora cuando permites que otros desafíen tus hipótesis."
      }
    ],
    interviewQuestion: "Háblame de una ocasión en la que tomaste una decisión difícil con información incompleta. ¿Cómo la abordaste y cuál fue el resultado?",
    en: "Are Right, A Lot",
    es: "Tienen Razón, en su Mayoría",
    concept_simple: "Para tomar buenas decisiones de forma constante, debes estar dispuesto a cambiar de opinión cuando surja nueva información. Busca la verdad, no tener la razón por orgullo.",
    en_pocas_palabras: "Escucha mucho, valida tus ideas y decide con valentía.",
    historia_dinosaurio: "Allo observó sutiles grietas en la ladera este de la montaña sagrada. Sabiendo que a la manada no le gustaba moverse, Allo se reunió con los centinelas del aire para cruzar datos de viento y humedad, demostrando científicamente la inestabilidad de la colina antes del deslave.",
    ejemplo_dinosaurios: {
      decision_correcta: "Cruzarse de brazos con los expertos de la isla para verificar las grietas.",
      decision_incorrecta: "Gritar que la colina va a caer solo porque tuviste una pesadilla anoche."
    },
    aplicacion_laboral: "Si estás convencido de que la interfaz nueva es mejor, pero las pruebas de usuario muestran que la gente se confunde, aceptas los resultados y rediseñas la pantalla.",
    ejemplo_vida_diaria: "Cuando estás perdido en una ruta, consultas el GPS y preguntas a un habitante local en lugar de seguir conduciendo por horas testarudamente.",
    resumen_final: {
      hacer: "Busca perspectivas diferentes a la tuya para enriquecer tu criterio.",
      evitar: "Rodearte únicamente de personas que te digan que sí a todo sin cuestionarte.",
      recordar: "Los mejores líderes se equivocan a menudo, pero corrigen su rumbo antes de que sea tarde."
    },
    definicion_formal_amazon: "Leaders are right a lot. They have strong judgment and good instincts. They seek diverse perspectives and work to disconfirm their beliefs.",
    actividad_inmediata: {
      pregunta: "¿Cuál es la característica principal de un líder que tiene buen criterio?",
      opcion_a: {
        texto: "Estar abierto a cambiar de opinión ante argumentos lógicos y datos objetivos.",
        correcta: true,
        feedback: "¡Fantástico! El verdadero criterio es humilde y persigue siempre la realidad del terreno."
      },
      opcion_b: {
        texto: "Sostener su opinión inicial hasta el final para no mostrar debilidad ante el equipo.",
        correcta: false,
        feedback: "Eso es obstinación, lo cual suele guiar a errores colosales en los proyectos."
      },
      opcion_c: {
        texto: "Dejar que el azar decida tirando una moneda en el aire.",
        correcta: false,
        feedback: "El azar no construye criterio ni garantiza la seguridad de la comarca."
      }
    }
  },
  {
    id: 4,
    enName: "Learn and Be Curious",
    esName: "Aprender y ser Curiosos",
    guardianName: "Veloci",
    dinoType: "veloci",
    dinoColor: "#FDE49C",
    description: "Los guardianes nunca terminan de aprender y siempre buscan mejorar. Sienten curiosidad por nuevas posibilidades y actúan para explorarlas.",
    narrativeMission: "Una extraña planta marchita las bayas medicinales de la Región. Las manadas tradicionales culpan a la mala suerte, pero Veloci quiere investigar los orígenes de la flora y sus variantes curativas. ¿Cómo actúa?",
    options: [
      {
        text: "Resignarse a la pérdida de bayas y conformarse con raíces secas sin investigar.",
        isCorrect: false,
        outcome: "¡Triste! Las defensas de la comarca bajaron por falta de medicina de calidad."
      },
      {
        text: "Explorar nuevas colinas, estudiar especies vegetales nunca antes vistas y registrar su comportamiento para hallar una cura natural.",
        isCorrect: true,
        outcome: "¡Maravilloso! Veloci descubrió una flor silvestre que detiene la plaga, salvando las bayas medicinales de toda la isla."
      },
      {
        text: "Declarar la plaga como un misterio maldito y prohibir la entrada a los huertos.",
        isCorrect: false,
        outcome: "¡Inútil! El miedo no curó a los heridos y el bosque continuó marchitándose."
      }
    ],
    lessonSteps: [
      {
        title: "El Poder de la Curiosidad",
        desc: "Un guardián con curiosidad activa busca entender el porqué de los fenómenos. La curiosidad es la mejor brújula para resolver enigmas en la isla.",
        example: "Veloci analiza la composición de las hojas caídas y los patrones de luz para entender la plaga."
      },
      {
        title: "Aprender Continuamente",
        desc: "Correcto: Leer sobre nuevas metodologías y aplicarlas para resolver cuellos de botella en tu trabajo cotidiano.<br>Incorrecto: Rechazar herramientas modernas argumentando que 'siempre lo hemos hecho a la antigua'.",
        example: "El conocimiento es la única herramienta que no pesa en tu inventario de aventura."
      }
    ],
    interviewQuestion: "Cuéntame sobre algo nuevo que hayas aprendido recientemente por iniciativa propia. ¿Cómo decidiste explorarlo y cómo lo aplicaste?",
    en: "Learn and Be Curious",
    es: "Aprender y ser Curiosos",
    concept_simple: "Mantén siempre viva la chispa de la curiosidad. Investiga cómo funcionan las cosas a tu alrededor, aprende nuevas habilidades y nunca asumas que ya lo sabes todo.",
    en_pocas_palabras: "Cada enigma en la isla es una oportunidad de volverte más sabio.",
    historia_dinosaurio: "Las bayas curativas del bosque se estaban marchitando misteriosamente. Veloci, movido por la curiosidad científica, cruzó los pantanos del sur para estudiar helechos exóticos que resistían climas similares, hallando en ellos un antídoto natural.",
    ejemplo_dinosaurios: {
      decision_correcta: "Cruzar a otras tierras para estudiar plantas resistentes y recolectar esporas.",
      decision_incorrecta: "Quedarse sentado quejándose de la mala suerte botánica del bosque."
    },
    aplicacion_laboral: "Dedicas una hora a la semana a probar ese nuevo framework de desarrollo para entender si puede acelerar la velocidad de carga de tus proyectos.",
    ejemplo_vida_diaria: "Cuando se descompone la canilla de tu cocina, buscas un video instructivo sobre plomería básica para intentar repararla en lugar de rendirte.",
    resumen_final: {
      hacer: "Haz preguntas profundas y busca el origen de los problemas cotidianos.",
      evitar: "Caer en la rutina y cerrarte a ideas solo porque son ajenas a tu especialidad.",
      recordar: "El aprendizaje es un viaje infinito; el día que dejas de aprender, dejas de liderar."
    },
    definicion_formal_amazon: "Leaders are never done learning and always seek to improve themselves. They are curious about new possibilities and act to explore them.",
    actividad_inmediata: {
      pregunta: "¿Cómo demuestras una curiosidad genuina en tu equipo de aventura?",
      opcion_a: {
        texto: "Haciendo preguntas abiertas para comprender los procesos y proponiendo experimentar con enfoques innovadores.",
        correcta: true,
        feedback: "¡Formidable! Así despiertas la creatividad y mejoras el rendimiento colectivo."
      },
      opcion_b: {
        texto: "Acatando las instrucciones mecánicamente sin cuestionar el valor de las tareas.",
        correcta: false,
        feedback: "Eso es pasividad; la curiosidad requiere tener la iniciativa de indagar más allá."
      },
      opcion_c: {
        texto: "Cambiando de proyecto todos los días sin terminar ninguno de los que inicias.",
        correcta: false,
        feedback: "Eso es dispersión, no curiosidad constructiva enfocada en dominar un área."
      }
    }
  },
  {
    id: 5,
    enName: "Hire and Develop the Best",
    esName: "Contratar y Desarrollar a los Mejores",
    guardianName: "Bronto",
    dinoType: "bronto",
    dinoColor: "#FFF9E7",
    description: "Los guardianes elevan la barra de rendimiento con cada incorporación y promoción. Reconocen el talento excepcional y lo impulsan.",
    narrativeMission: "La defensa de la comarca necesita reclutas para proteger el Cristal del Caos. Bronto no busca a los más robustos, sino a aquellos con la disciplina de superar a los maestros actuales. ¿Cómo entrena Bronto a su equipo?",
    options: [
      {
        text: "Elegir solo a sus amigos cercanos para mantener el control de la arena de combate sin esfuerzo.",
        isCorrect: false,
        outcome: "¡Inseguridad! El Cristal fue robado en la primera guardia nocturna por falta de entrenamiento real."
      },
      {
        text: "Identificar talentos excepcionales en las crías, darles misiones que los desafíen y guiarlos para que eleven la barra de toda la manada.",
        isCorrect: true,
        outcome: "¡Victoria épica! Los reclutas diseñaron estrategias defensivas de vanguardia y protegieron el Cristal con maestría."
      },
      {
        text: "Entrenar a todos con una rutina única, estricta y antigua sin atender sus talentos individuales.",
        isCorrect: false,
        outcome: "Muchos reclutas talentosos se frustraron y abandonaron las filas defensivas."
      }
    ],
    lessonSteps: [
      {
        title: "Elevar la Barra",
        desc: "Un líder talentoso no le teme a que sus compañeros sean más inteligentes o fuertes. Al contrario, busca rodearse de gigantes para elevar los estándares del grupo.",
        example: "Bronto ayuda a los jóvenes veloces a especializarse en tácticas de flanqueo ágiles."
      },
      {
        title: "Mentoría e Impacto",
        desc: "Correcto: Dedicar tiempo a revisar el código de un programador principiante y sugerirle mejoras constructivas para su crecimiento.<br>Incorrecto: Hacer el trabajo tú mismo porque 'acabas más rápido' que enseñándole a otro.",
        example: "El éxito de un guardián se mide por el crecimiento de las criaturas que guía."
      }
    ],
    interviewQuestion: "Cuéntame sobre algún colega al que hayas ayudado a crecer profesionalmente. ¿Qué hiciste y cómo se refleja su éxito hoy?",
    en: "Hire and Develop the Best",
    es: "Contratar y Desarrollar a los Mejores",
    concept_simple: "Busca siempre trabajar con personas con gran potencial, guíalas con paciencia, celebra sus logros y ayúdalas a superar sus propios límites. Un buen equipo te hace mejor a ti también.",
    en_pocas_palabras: "Tu misión es formar líderes que lleguen más lejos de lo que tú has llegado.",
    historia_dinosaurio: "Bronto vio potencial en un joven anquilosaurio que era torpe con su mazo. En lugar de relegarlo a vigilar nidos, Bronto lo emparejó con veteranos para que aprendiera a usar su cola como herramienta constructiva de barricadas de piedra.",
    ejemplo_dinosaurios: {
      decision_correcta: "Asignar mentores y diseñar retos específicos para potenciar su habilidad oculta.",
      decision_incorrecta: "Decirle que no sirve para defender la arena y mandarlo a juntar ramitas secas."
    },
    aplicacion_laboral: "Cuando se abre una vacante en tu proyecto, buscas a alguien con habilidades técnicas que complementen las carencias del grupo actual, no a alguien idéntico a ti.",
    ejemplo_vida_diaria: "En el equipo de fútbol de tu vecindario, animas a los jóvenes con talento dándoles consejos tácticos en lugar de dejarlos siempre en el banco de suplentes.",
    resumen_final: {
      hacer: "Dedica tiempo de calidad a aconsejar y capacitar a tus colaboradores o compañeros.",
      evitar: "Sentir celos profesionales cuando un miembro de tu equipo destaca o es promovido.",
      recordar: "Los líderes fuertes crean equipos capaces de funcionar con éxito absoluto sin su presencia constante."
    },
    definicion_formal_amazon: "Leaders raise the performance bar with every hire and promotion. They recognize exceptional talent and willingly move them throughout the organization. Leaders develop leaders and take their role in coaching others seriously.",
    actividad_inmediata: {
      pregunta: "¿Cuál es el rol de un guardián en el desarrollo de su equipo de aventura?",
      opcion_a: {
        texto: "Identificar las fortalezas únicas de cada miembro, delegar misiones ambiciosas y actuar como mentor constante.",
        correcta: true,
        feedback: "¡Soberbio! Es la única forma de consolidar un equipo autosuficiente de alto impacto."
      },
      opcion_b: {
        texto: "Darles tareas repetitivas y de bajo impacto para que no se equivoquen nunca.",
        correcta: false,
        feedback: "Eso estanca su potencial y genera aburrimiento en los talentos de la comarca."
      },
      opcion_c: {
        texto: "Llevarse el crédito de los éxitos de los demás para impresionar al Rey de la comarca.",
        correcta: false,
        feedback: "Eso destruye la confianza y ahuyenta a los mejores talentos del equipo."
      }
    }
  },
  {
    id: 6,
    enName: "Insist on the Highest Standards",
    esName: "Insistir en los Estándares más Altos",
    guardianName: "Stego",
    dinoType: "stego",
    dinoColor: "#FFD54F",
    description: "Los líderes tienen estándares implacablemente altos, incluso si muchos piensan que son excesivos.",
    narrativeMission: "Las murallas defensivas de la Cantera de Cristal se construyeron apresuradamente con piedra caliza frágil. Stego nota fallas geométricas que colapsarían ante un sismo menor, pero el equipo está cansado. ¿Qué hace?",
    options: [
      {
        text: "Aceptar la obra porque reconstruirla requerirá excavar más granito y trabajar horas extra.",
        isCorrect: false,
        outcome: "¡Inseguridad! Las murallas cedieron ante la primera ráfaga de viento fuerte otoñal."
      },
      {
        text: "Insistir en demoler las secciones débiles de la muralla y tallar bloques de granito macizo con alineación milimétrica.",
        isCorrect: true,
        outcome: "¡Espectacular! La nueva muralla es un monumento indestructible que garantiza la paz de la comarca por generaciones."
      },
      {
        text: "Pintar los bloques débiles para que se vean bonitos a la distancia sin corregir la base estructural.",
        isCorrect: false,
        outcome: "¡Farsa! La debilidad oculta provocó un colapso parcial en medio de la noche."
      }
    ],
    lessonSteps: [
      {
        title: "La Perfección como Hábito",
        desc: "Insistir en estándares altos no es capricho. Es comprender que los defectos pequeños se amplifican con el tiempo. El trabajo bien hecho desde el inicio evita parches eternos.",
        example: "Stego mide las juntas de las piedras con agua para asegurar un nivel perfecto en el muro."
      },
      {
        title: "Elevar la Barra en Entregas",
        desc: "Correcto: Dedicar el tiempo necesario para probar tu código bajo situaciones críticas de carga antes de entregarlo.<br>Incorrecto: Entregar un software lleno de errores argumentando que 'luego lo arreglaremos sobre la marcha'.",
        example: "No dejes pasar fallas obvias solo porque es más cómodo ignorarlas."
      }
    ],
    interviewQuestion: "Cuéntame sobre una situación donde te negaste a comprometer la calidad de un producto o proyecto a pesar de la presión del tiempo. ¿Qué hiciste?",
    en: "Insist on the Highest Standards",
    es: "Insistir en los Estándares más Altos",
    concept_simple: "No te conformes con soluciones a medias o trabajos que solo cumplen lo mínimo para pasar. Esfuérzate por lograr la excelencia y mantén la barra de calidad lo más alta posible.",
    en_pocas_palabras: "Tu firma de calidad se imprime en cada bloque de piedra que colocas.",
    historia_dinosaurio: "Stego detuvo la entrega de la muralla este porque vio que la mezcla de arcilla estaba aguada. A pesar de los quejas de los obreros por el retraso de un día, Stego mezcló personalmente arena volcánica de alta resistencia para garantizar que el muro durara un siglo.",
    ejemplo_dinosaurios: {
      decision_correcta: "Rechazar bloques mal cortados e instruir al equipo sobre la mezcla correcta de arcilla.",
      decision_incorrecta: "Colocar los bloques agrietados de todos modos y cruzar los dedos para que no tiemble la tierra."
    },
    aplicacion_laboral: "Revisas tu informe dos veces para corregir fallas de ortografía, enlaces rotos y datos inexactos antes de enviarlo a tus socios principales.",
    ejemplo_vida_diaria: "Al lavar tu vajilla, vuelves a enjabonar aquellos platos que quedaron con un rastro opaco de grasa en lugar de secarlos y guardarlos así.",
    resumen_final: {
      hacer: "Exige de ti y de tus compañeros un trabajo pulido y profesional en todo momento.",
      evitar: "Aceptar la mediocridad o justificar un trabajo descuidado con el pretexto de la prisa.",
      recordar: "La calidad óptima requiere autodisciplina y valentía para decir: esto no está listo aún."
    },
    definicion_formal_amazon: "Leaders have relentlessly high standards—many people may think these standards are unreasonably high. Leaders are continually raising the bar and drive their teams to deliver high-quality products, services, and processes. Leaders do not compromise on quality.",
    actividad_inmediata: {
      pregunta: "¿Qué significa sostener un estándar alto al escribir código o diseñar herramientas?",
      opcion_a: {
        texto: "Escribir pruebas automatizadas rigurosas, documentar las rutas de acceso y corregir los errores apenas aparecen.",
        correcta: true,
        feedback: "¡Fantástico! Así construyes software robusto e indestructible a largo plazo."
      },
      opcion_b: {
        texto: "Agregar animaciones en 3D que distraigan de las fallas críticas de funcionamiento.",
        correcta: false,
        feedback: "Los adornos visuales no compensan un motor interno inestable y lleno de errores."
      },
      opcion_c: {
        texto: "Apurar la entrega omitiendo las pruebas críticas de seguridad para ganarle al calendario.",
        correcta: false,
        feedback: "Eso es recortar esquinas, lo cual tarde o temprano traerá fallas graves en producción."
      }
    }
  },
  {
    id: 7,
    enName: "Think Big",
    esName: "Pensar en Grande",
    guardianName: "Anky",
    dinoType: "anky",
    dinoColor: "#D1D5FF",
    description: "Pensar en pequeño es una profecía autocumplida. Los líderes crean y comunican una dirección audaz que inspira resultados.",
    narrativeMission: "La isla sufre escasez de agua dulce durante las sequías de verano. Las demás manadas sugieren cavar pequeños pozos individuales que durarán solo unas pocas lunas. ¿Qué colosal proyecto propone Anky?",
    options: [
      {
        text: "Cavar un pozo pequeño en su propio huerto para asegurar su supervivencia personal.",
        isCorrect: false,
        outcome: "El pozo se secó rápidamente a mitad del verano y el huerto de Anky murió."
      },
      {
        text: "Diseñar un monumental acueducto de granito que canalice el agua de la cordillera nevada hacia todos los valles de la isla.",
        isCorrect: true,
        outcome: "¡Hazaña legendaria! El acueducto trajo agua abundante, transformando la isla árida en un paraíso eterno."
      },
      {
        text: "Sugerir que toda la manada beba solo una taza de rocío de hoja al día para racionar al máximo.",
        isCorrect: false,
        outcome: "La manada se debilitó por la deshidratación severa y no pudo completar la defensa."
      }
    ],
    lessonSteps: [
      {
        title: "La Visión Audaz",
        desc: "Pensar en grande te obliga a buscar soluciones de raíz. Si apuntas a resolver el problema a escala masiva, diseñas sistemas mucho más resistentes y duraderos.",
        example: "Anky dibuja planos de canales de irrigación de piedra usando la gravedad natural de los montes."
      },
      {
        title: "Inspirar un Futuro Común",
        desc: "Correcto: Diseñar una arquitectura en la nube capaz de escalar de 1,000 a 10 millones de usuarios sin colapsar.<br>Incorrecto: Limitar tu diseño para que solo funcione en tu computadora local porque te da pereza planificar la infraestructura.",
        example: "Propón ideas audaces que inviten a otros a unirse para construir algo colosal."
      }
    ],
    interviewQuestion: "Háblame de una idea audaz que hayas propuesto y ejecutado en tu trabajo o comunidad. ¿Cómo inspiraste a otros para hacerla realidad?",
    en: "Think Big",
    es: "Pensar en Grande",
    concept_simple: "No te limites a resolver los problemas pequeños de hoy. Atrévete a imaginar un futuro mucho mejor, diseña planes ambiciosos y lidera el camino hacia soluciones de gran escala.",
    en_pocas_palabras: "Apuntar a las estrellas te obliga a estirar tus alas de gigante.",
    historia_dinosaurio: "Mientras la comarca discutía la ración de agua de lluvia, Anky escaló la cordillera nevada para inspeccionar los glaciares. Regresó con un trozo de hielo y un mapa tallado en madera, convenciendo a la manada de unir fuerzas para labrar el gran acueducto de piedra.",
    ejemplo_dinosaurios: {
      decision_correcta: "Organizar brigadas para construir canales de piedra permanentes de montaña a valle.",
      decision_incorrecta: "Discutir por horas quién tiene derecho a usar el único balde de lodo del pozo seco."
    },
    aplicacion_laboral: "En lugar de lanzar una aplicación para que la usen solo tus compañeros de oficina, creas un portal web con soporte multi-idioma para resolver la necesidad del sector entero.",
    ejemplo_vida_diaria: "Cuando limpias tu hogar, organizas un día de embellecimiento del barrio completo y siembra de árboles junto a tus vecinos.",
    resumen_final: {
      hacer: "Diseña misiones y estrategias con visión de escalabilidad e impacto duradero.",
      evitar: "Tomar el camino fácil o desechar ideas geniales solo porque requieren un mayor esfuerzo inicial.",
      recordar: "Los proyectos colosales asustan al principio, pero son los únicos que de verdad transforman la historia."
    },
    definicion_formal_amazon: "Thinking small is a self-fulfilling prophecy. Leaders create and communicate a bold direction that inspires results. They think differently and look around corners for ways to serve customers.",
    actividad_inmediata: {
      pregunta: "¿Cómo se visualiza el principio de Pensar en Grande en un proyecto de software?",
      opcion_a: {
        texto: "Diseñar una base de datos flexible, modular y escalable que admita millones de registros sin requerir reescrituras de código completas.",
        correcta: true,
        feedback: "¡Fantástico! Eso es planificar el éxito desde los cimientos y evitar cuellos de botella severos."
      },
      opcion_b: {
        texto: "Escribir código rápido y desordenado esperando que el proyecto se cancele pronto.",
        correcta: false,
        feedback: "Eso es negligencia a corto plazo, la antítesis de pensar en grande y con responsabilidad."
      },
      opcion_c: {
        texto: "Hacer exactamente lo mismo que hace el competidor pequeño para evitar riesgos de mercado.",
        correcta: false,
        feedback: "Pensar en grande requiere innovación, diferenciación y valentía para trazar nuevos caminos."
      }
    }
  },
  {
    id: 8,
    enName: "Bias for Action",
    esName: "Sesgo por la Acción",
    guardianName: "Para",
    dinoType: "para",
    dinoColor: "#77BE66",
    description: "La velocidad es importante. Muchas decisiones y acciones son reversibles y no requieren un estudio extensivo.",
    narrativeMission: "Un incendio provocado por un rayo amenaza con devorar los huertos sagrados de la comarca. No hay tiempo para reunir al parlamento de la isla; el fuego avanza rápido. ¿Qué acción decide tomar Para?",
    options: [
      {
        text: "Escribir una propuesta detallada de prevención y contingencia de incendios forestales para debatirla el próximo mes.",
        isCorrect: false,
        outcome: "¡Tragedia! El bosque sagrado se redujo a cenizas mientras se redactaba la propuesta en tablillas."
      },
      {
        text: "Derribar de inmediato con su fuerte cráneo los árboles secos de la orilla para crear un cortafuegos salvavidas de forma audaz.",
        isCorrect: true,
        outcome: "¡Excelente decisión! El cortafuegos detuvo las llamas, salvando la flora y el refugio de toda la comarca."
      },
      {
        text: "Huir hacia la playa esperando que cambie el viento o comience a llover solo.",
        isCorrect: false,
        outcome: "El viento avivó las llamas y el humo sofocó la playa de los refugiados."
      }
    ],
    lessonSteps: [
      {
        title: "La Velocidad del Líder",
        desc: "La parálisis por análisis destruye oportunidades críticas en el terreno de juego. Las decisiones reversibles deben tomarse rápido; es mejor aprender en marcha que estancarse en el debate.",
        example: "Para emite su llamado sónico de alerta mientras derriba la madera seca para despejar el camino."
      },
      {
        title: "Acción Calculada",
        desc: "Correcto: Lanzar una versión básica de tu software para recibir feedback de usuarios reales en un día.<br>Incorrecto: Retrasar el lanzamiento por 6 meses debatiendo qué tono de azul usar en la barra superior.",
        example: "Haz que las cosas sucedan en lugar de teorizar sobre cómo sucederían."
      }
    ],
    interviewQuestion: "Cuéntame sobre una ocasión en la que tuviste que actuar con urgencia y tomar una decisión rápida sin contar con el consentimiento de todo tu grupo. ¿Cómo resultó?",
    en: "Bias for Action",
    es: "Sesgo por la Acción",
    concept_simple: "No dejes que el miedo al error te paralice. Cuando la urgencia golpea, es preferible tomar una decisión razonada de inmediato, avanzar y corregir los pequeños desvíos en el camino.",
    en_pocas_palabras: "Es mejor pedir perdón por actuar rápido, que permiso para quedarte quieto.",
    historia_dinosaurio: "Con las primeras chispas en el cañón, Para no esperó el silbato de reunión del cacique. Corrió de inmediato a la represa, soltó los troncos de control y desvió un hilo de agua para humedecer los huertos antes de que el fuego cruzara el límite.",
    ejemplo_dinosaurios: {
      decision_correcta: "Tomar acción inmediata para aislar el peligro y guiar a la manada ágilmente.",
      decision_incorrecta: "Discutir bajo el humo de la nube si el fuego calienta a 200 o 300 grados centígrados."
    },
    aplicacion_laboral: "Si ves que el servidor tiene una carga inusual, reinicias el proceso de inmediato para aliviar la memoria en lugar de esperar una reunión formal del comité de TI.",
    ejemplo_vida_diaria: "Si ves que un vaso de agua se está por derramar sobre el teclado de tu computadora, lo retiras de inmediato en lugar de buscar un paño seco primero.",
    resumen_final: {
      hacer: "Actúa de forma decidida y asume la responsabilidad de tus elecciones rápidas.",
      evitar: "Tener miedo al fracaso menor y retrasar entregas críticas por perfeccionismo excesivo.",
      recordar: "Muchas decisiones son puertas de doble sentido; si entras y no te gusta, puedes dar la vuelta y salir."
    },
    definicion_formal_amazon: "Speed matters in business. Many decisions and actions are reversible and do not need extensive study. We value calculated risk taking.",
    actividad_inmediata: {
      pregunta: "¿Cuándo es más apropiado aplicar un Sesgo por la Acción?",
      opcion_a: {
        texto: "Cuando la decisión es reversible, el costo del retraso es alto y se requiere validar una hipótesis con urgencia.",
        correcta: true,
        feedback: "¡Perfecto! Tomar acción calculada te permite recopilar datos reales y corregir el rumbo rápido."
      },
      opcion_b: {
        texto: "Cuando se va a cambiar la infraestructura completa del sistema que soporta las finanzas globales de la empresa.",
        correcta: false,
        feedback: "¡Peligro! Esas son decisiones críticas no reversibles que exigen planeación detallada y revisiones de seguridad estrictas."
      },
      opcion_c: {
        texto: "Cuando no quieres pensar en los riesgos y prefieres actuar a ciegas.",
        correcta: false,
        feedback: "El sesgo por la acción valora el riesgo calculado, no la imprudencia sin análisis."
      }
    }
  },
  {
    id: 9,
    enName: "Frugality",
    esName: "Frugalidad",
    guardianName: "Spino",
    dinoType: "spino",
    dinoColor: "#FFF2CC",
    description: "Lograr más con menos. Las limitaciones fomentan el ingenio, la autosuficiencia y la invención ingeniosa.",
    narrativeMission: "La Fortaleza del Valle necesita reforzarse contra el viento helado del invierno, pero la madera sagrada de las laderas se ha agotado por completo. No hay oro ni materiales importados de lujo. ¿Cómo actúa Spino?",
    options: [
      {
        text: "Pedir un préstamo de gemas de oro a los duendes de las montañas para comprar mármol importado caro.",
        isCorrect: false,
        outcome: "¡Fracaso! La comarca quedó sumida en deudas extremas y no se terminó la muralla a tiempo."
      },
      {
        text: "Aprovechar las ramas caídas, el lodo arcilloso del pantano y las hojas de palmera secas para crear un aislante térmico ultraeficiente.",
        isCorrect: true,
        outcome: "¡Brillante! El refugio quedó perfectamente abrigado y sellado sin gastar un solo recurso valioso. ¡Ingenio puro!"
      },
      {
        text: "Dejar la Fortaleza abierta al viento invernal, argumentando que el frío fortalece el espíritu.",
        isCorrect: false,
        outcome: "Muchos guardianes enfermaron por la exposición constante a las bajas temperaturas."
      }
    ],
    lessonSteps: [
      {
        title: "Hacer Más con Menos",
        desc: "La frugalidad no es tacañería; es creatividad pura bajo restricciones. Los recursos ilimitados vuelven perezosos a los equipos; la escasez te obliga a inventar soluciones extraordinarias.",
        example: "Spino utiliza lodo seco con paja porque atrapa el calor interno mucho mejor que el granito frío."
      },
      {
        title: "Ingenio frente a Presupuesto",
        desc: "Correcto: Optimizar las consultas de la base de datos para que el software corra rápido en un servidor barato.<br>Incorrecto: Comprar un servidor diez veces más caro para compensar un código ineficiente y desordenado.",
        example: "La inteligencia y el ingenio valen más que todo el oro de la montaña."
      }
    ],
    interviewQuestion: "Cuéntame sobre una ocasión en la que tuviste que resolver un problema crítico con recursos muy limitados (tiempo, dinero o personal). ¿Cómo lo solucionaste?",
    en: "Frugality",
    es: "Frugalidad",
    concept_simple: "Valora los recursos de los que dispones. No gastes de más de forma innecesaria; usa la cabeza, recicla y busca la manera más inteligente de lograr un gran impacto con el menor gasto posible.",
    en_pocas_palabras: "Las restricciones son la levadura que despierta tu creatividad.",
    historia_dinosaurio: "Para reconstruir el puente de pesca, Spino no taló árboles jóvenes. En su lugar, recolectó ramas flotantes arrastradas por la corriente del río y las tejió con lianas resistentes del pantano, completando el puente en un solo día.",
    ejemplo_dinosaurios: {
      decision_correcta: "Reciclar ramas sueltas y lianas silvestres para construir el puente fluvial.",
      decision_incorrecta: "Comprar tablones tallados de madera noble de la isla lejana a cambio de tus provisiones de invierno."
    },
    aplicacion_laboral: "En lugar de contratar una agencia externa costosa para hacer un video explicativo, usas un software de grabación de pantalla gratuito para mostrar el flujo tú mismo.",
    ejemplo_vida_diaria: "Preparas tu almuerzo para llevar al trabajo utilizando las verduras que te quedaron de la cena anterior en lugar de ordenar comida rápida cara todos los días.",
    resumen_final: {
      hacer: "Busca siempre optimizar los costos y ahorrar recursos valiosos para la comarca.",
      evitar: "Arrojar dinero o recursos a un problema antes de haber pensado en una alternativa ingeniosa.",
      recordar: "No hay mérito en gastar una fortuna para solucionar un problema que requería solo una idea astuta."
    },
    definicion_formal_amazon: "Accomplish more with less. Constraints breed resourcefulness, self-sufficiency, and invention. There are no extra points for growing headcount, budget size, or fixed expense.",
    actividad_inmediata: {
      pregunta: "¿Cuál es el enfoque correcto de la frugalidad en el desarrollo tecnológico?",
      opcion_a: {
        texto: "Escribir algoritmos limpios que consuman pocos recursos de almacenamiento y requieran servidores económicos.",
        correcta: true,
        feedback: "¡Excelente! Eso garantiza la viabilidad financiera del proyecto y una carga veloz para todos."
      },
      opcion_b: {
        texto: "Eliminar las pruebas de seguridad del sistema para no gastar en personal de revisión.",
        correcta: false,
        feedback: "¡Cuidado! Ahorrar en seguridad es un error catastrófico que destruirá la confianza y costará fortunas reparar."
      },
      opcion_c: {
        texto: "Comprar software de última generación con licencias carísimas que tu equipo solo usará al 5%.",
        correcta: false,
        feedback: "Eso es desperdicio; la frugalidad promueve adquirir y usar solo aquello que genere un valor real."
      }
    }
  },
  {
    id: 10,
    enName: "Earn Trust",
    esName: "Ganarse la Confianza",
    guardianName: "Compy",
    dinoType: "compy",
    dinoColor: "#FF758F",
    description: "Los líderes escuchan atentamente, hablan con franqueza y se tratan con respeto. Son autocríticos y admiten sus errores públicamente.",
    narrativeMission: "Compy olvidó cerrar las compuertas de agua del estanque de reserva de la comarca, provocando una inundación menor en los cultivos vecinos de melones. Nadie vio quién lo hizo. ¿Qué decisión toma Compy?",
    options: [
      {
        text: "Culpar a un tiranosaurio Rex grande porque todos en la isla le temen y nadie cuestionará la acusación.",
        isCorrect: false,
        outcome: "¡Injusto! Se generó una gran desconfianza mutua y rencor entre las manadas."
      },
      {
        text: "Reconocer honestamente su descuido ante los vecinos, disculparse de corazón y trabajar duro junto a ellos para canalizar el agua y salvar los melones.",
        isCorrect: true,
        outcome: "¡Formidable! La honestidad y el trabajo duro de Compy fortalecieron los lazos de amistad y respeto en toda la comarca."
      },
      {
        text: "Esconderse bajo las raíces del gran sauce y esperar a que el agua se evapore sola con los días.",
        isCorrect: false,
        outcome: "Los melones se pudrieron y la comarca sufrió desabasto, sabiendo que alguien ocultaba la verdad."
      }
    ],
    lessonSteps: [
      {
        title: "La Fuerza de la Honestidad",
        desc: "La confianza no se construye fingiendo infalibilidad. Se gana siendo transparente, admitiendo los fallos propios de inmediato y actuando con rectitud para repararlos.",
        example: "Compy habla de frente, con tono calmado y sin buscar justificaciones simplistas para su error."
      },
      {
        title: "Transparencia Profesional",
        desc: "Correcto: Comunicar de inmediato a tu socio que la base de datos sufrió un retraso por tu culpa y explicar las acciones para corregirlo.<br>Incorrecto: Esconder el error esperando que nadie note la falla de los datos hasta el cierre del mes.",
        example: "Sé humilde para aprender y firme para sostener tu palabra."
      }
    ],
    interviewQuestion: "Háblame de una situación real en la que cometiste un error grave en tu proyecto. ¿Cómo lo comunicaste y qué hiciste para reparar la confianza del grupo?",
    en: "Earn Trust",
    es: "Ganarse la Confianza",
    concept_simple: "Trata a todos tus aliados con respeto absoluto. Habla siempre con la verdad, reconoce tus debilidades de forma abierta y asume la responsabilidad de tus promesas.",
    en_pocas_palabras: "La confianza se gana en mil batallas cotidianas y se destruye en una sola mentira.",
    historia_dinosaurio: "Al perder una herramienta sagrada de excavación, Compy no culpó al viento. Fue directo con el jefe artesano de la Fortaleza, le confesó su distracción y labró una nueva punta de piedra durante la noche para reponerla antes del amanecer.",
    ejemplo_dinosaurios: {
      decision_correcta: "Admitir la distracción públicamente y trabajar extra para solucionar el impacto.",
      decision_incorrecta: "Fingir que la herramienta desapareció por arte de magia negra del bosque."
    },
    aplicacion_laboral: "Si no lograste terminar la presentación prometida para el lunes, avisas el viernes con franqueza en lugar de inventar una excusa médica el lunes por la mañana.",
    ejemplo_vida_diaria: "Si rompes una taza favorita de tu compañero de cuarto, se lo dices directamente y te ofreces a comprarle una similar en lugar de esconder los pedazos de cerámica en la basura.",
    resumen_final: {
      hacer: "Sé el primero en señalar tus propios errores antes de que otros lo hagan por ti.",
      evitar: "Hablar a espaldas de tus compañeros o criticar sus ideas de manera poco constructiva.",
      recordar: "Un verdadero guardián sabe que la reputación de honor es el escudo más resistente de la isla."
    },
    definicion_formal_amazon: "Leaders listen attentively, speak candidly, and treat others respectfully. They are vocally self-critical, even when doing so is awkward or embarrassing. Leaders do not believe their or their team’s body odor smells of perfume. They benchmark themselves and their teams against the best.",
    actividad_inmediata: {
      pregunta: "¿Cuál es la base para ganarse la confianza en un equipo de aventura?",
      opcion_a: {
        texto: "Actuar con absoluta transparencia, cumplir con tus compromisos y ser humilde para reconocer cuando te equivocas.",
        correcta: true,
        feedback: "¡Formidable! Así consolidas un ambiente seguro, de colaboración honesta y alto impacto."
      },
      opcion_b: {
        texto: "Hacer promesas espectaculares aunque sepas de antemano que no tienes el tiempo para cumplirlas.",
        correcta: false,
        feedback: "Las promesas vacías destruyen la confianza rápidamente cuando los resultados no llegan."
      },
      opcion_c: {
        texto: "Esconder los datos negativos del rendimiento del proyecto para que todos sigan felices.",
        correcta: false,
        feedback: "Ocultar la realidad solo prolonga los problemas y debilita la confianza cuando la verdad sale a la luz."
      }
    }
  },
  {
    id: 11,
    enName: "Dive Deep",
    esName: "Profundizar",
    guardianName: "Masa",
    dinoType: "mosasaur",
    dinoColor: "#5D9C97",
    description: "Los líderes operan en todos los niveles, se mantienen conectados con los detalles y validan sus teorías de forma constante.",
    narrativeMission: "El agua del lago sagrado se está volviendo ácida de forma inexplicable. Los vigías de la orilla dicen que es un ciclo estacional, pero Masa sospecha de una filtración de azufre en lo más profundo del abismo. ¿Qué decide hacer?",
    options: [
      {
        text: "Aceptar la opinión de los vigías de la superficie para no realizar una inmersión peligrosa en el agua helada.",
        isCorrect: false,
        outcome: "¡Fracaso! La acidez aumentó y dañó gravemente la flora y la fauna lacustre."
      },
      {
        text: "Sumergirse en la fosa abisal profunda, recolectar muestras de mineral directamente de las fisuras y contrastar los datos con hechos científicos.",
        isCorrect: true,
        outcome: "¡Brillante! Masa halló la grieta de azufre rota por el sismo y la selló con cemento hidráulico natural, salvando el lago sagrado."
      },
      {
        text: "Colocar un filtro de hojas secas en la superficie del agua y declarar el misterio resuelto.",
        isCorrect: false,
        outcome: "El filtro flotante solo retuvo la basura superficial, mientras el lago profundo seguía acidificándose."
      }
    ],
    lessonSteps: [
      {
        title: "Ir al Fondo de las Cosas",
        desc: "Las explicaciones superficiales suelen ser erróneas o insuficientes. Un guardián debe investigar hasta el origen físico del problema, sin temor a ensuciarse las garras o descender al abismo.",
        example: "Masa analiza la temperatura y conductividad del agua mineral para hallar la anomalía geológica."
      },
      {
        title: "La Regla de los Datos",
        desc: "Correcto: Analizar las bitácoras del servidor línea por línea para encontrar la causa raíz de una desconexión intermitente.<br>Incorrecto: Asumir que 'el internet falló en toda la zona' y cerrar el reporte sin comprobar los logs locales.",
        example: "Ninguna tarea de detalle está por debajo de la dignidad de un verdadero guardián."
      }
    ],
    interviewQuestion: "Cuéntame sobre un problema complejo que hayas resuelto investigando los detalles más profundos por ti mismo. ¿Qué datos analizaste y qué descubriste?",
    en: "Dive Deep",
    es: "Profundizar",
    concept_simple: "No te conformes con lo que se ve por encima. Cuando algo falle en tu aventura, investiga a fondo, recopila datos precisos, haz preguntas difíciles y llega a la causa real de la situación.",
    en_pocas_palabras: "Bajo la superficie de las cosas se esconden las verdaderas respuestas.",
    historia_dinosaurio: "Masa no se fío de las teorías de los pescadores sobre la escasez de salmones. Nadó río arriba contra corriente, inspeccionó el lecho pedregoso y descubrió una red de algas invasoras que atrapaba las huevas antes de nacer, retirándolas pacientemente con su cola.",
    ejemplo_dinosaurios: {
      decision_correcta: "Bajar a inspeccionar el lecho del río y medir las algas directamente.",
      decision_incorrecta: "Decir que los salmones se fueron de vacaciones de invierno a otra costa lejana."
    },
    aplicacion_laboral: "Si el presupuesto no cuadra por un dólar, revisas la planilla de transacciones una por una hasta encontrar el cargo duplicado o erróneo.",
    ejemplo_vida_diaria: "Si tu auto hace un ruido extraño en el motor, abres el capot e inspeccionas las correas con una linterna en lugar de subir el volumen de la radio para ignorarlo.",
    resumen_final: {
      hacer: "Compara siempre lo que te dicen con los datos objetivos que puedes validar directamente.",
      evitar: "Delegar el análisis de los problemas críticos sin mantenerte involucrado en los detalles.",
      recordar: "El diablo está en los detalles, pero también allí se esconde la llave para salvar la comarca."
    },
    definicion_formal_amazon: "Leaders operate at all levels, stay connected to the details, audit frequently, and are skeptical when metrics and anecdote differ. No task is beneath them.",
    actividad_inmediata: {
      pregunta: "¿Qué significa operar con el principio de Profundizar en tu día a día?",
      opcion_a: {
        texto: "Analizar las raíces físicas del problema contrastando opiniones con métricas reales y auditar los detalles tú mismo.",
        correcta: true,
        feedback: "¡Magnífico! Esa es la única manera de asegurar soluciones reales, estables y duraderas."
      },
      opcion_b: {
        texto: "Asumir que las métricas del sistema siempre son perfectas y no requieren verificación manual.",
        correcta: false,
        feedback: "Cuidado, los datos pueden estar sesgados o incompletos si no auditas las fuentes."
      },
      opcion_c: {
        texto: "Hacer suposiciones rápidas basándote en rumores o anécdotas de pasillo.",
        correcta: false,
        feedback: "Eso genera soluciones temporales deficientes y desvíos severos en la aventura."
      }
    }
  },
  {
    id: 12,
    enName: "Have Backbone; Disagree and Commit",
    esName: "Tener Carácter; Desacuerdo y Compromiso",
    guardianName: "Iguan",
    dinoType: "iguanodon",
    dinoColor: "#FFA45C",
    description: "Los líderes respetan las decisiones tomadas, pero tienen la obligación de desafiarlas con valentía si están en desacuerdo.",
    narrativeMission: "El consejo de ancianos propone cavar la trinchera de defensa de la comarca sobre suelo de arenas movedizas movedizas porque se ve más vistoso. Iguan sabe que es una idea desastrosa. ¿Cómo actúa?",
    options: [
      {
        text: "Guardar silencio para evitar discusiones acaloradas con los ancianos del consejo.",
        isCorrect: false,
        outcome: "¡Tragedia! La muralla defensiva se hundió en la arena a las pocas horas de construida."
      },
      {
        text: "Exponer sus objeciones con datos del suelo y respeto ante el consejo, pero una vez tomada la votación final por la mayoría, comprometerse al 100% para cavarla lo mejor posible en la zona elegida.",
        isCorrect: true,
        outcome: "¡Ejemplar! Iguan defendió la verdad técnica con firmeza y, al perder la votación, lideró las tareas de refuerzo, minimizando los riesgos de derrumbe."
      },
      {
        text: "Boicotear el trabajo de la trinchera en secreto para demostrar que el plan del consejo fallaría tarde o temprano.",
        isCorrect: false,
        outcome: "La falta de unión debilitó a la comarca y la fortaleza fue invadida por depredadores del norte."
      }
    ],
    lessonSteps: [
      {
        title: "Defender la Verdad con Honor",
        desc: "Tener carácter implica no ceder ante la presión de grupo cuando sabes que un plan tiene fallas lógicas. Sin embargo, una vez que el equipo decide, la desunión es veneno. Te comprometes por entero al éxito común.",
        example: "Iguan utiliza muestras de arena húmeda para explicar el peligro de licuefacción al consejo."
      },
      {
        title: "Objeción Respetuosa y Unidad",
        desc: "Correcto: Explicar por qué consideras que el servidor elegido fallará y, si el jefe insiste, trabajar con toda tu energía para que el sistema funcione óptimamente.<br>Incorrecto: Ceder sin debatir o sabotear el plan adoptado diciendo 'se los advertí' cuando falle.",
        example: "Expresa tu desacuerdo con respeto y tu compromiso con pasión."
      }
    ],
    interviewQuestion: "Cuéntame sobre una ocasión en la que estuviste en total desacuerdo con una decisión tomada por tus líderes o compañeros. ¿Cómo expresaste tu punto de vista y qué hiciste después?",
    en: "Have Backbone; Disagree and Commit",
    es: "Tener Carácter; Desacuerdo y Compromiso",
    concept_simple: "Defiende tus ideas con respeto, valentía y datos sólidos ante el grupo. Pero si la decisión tomada no favorece tu postura, apóyala de forma incondicional para lograr el mejor resultado común posible.",
    en_pocas_palabras: "Voz firme para debatir, hombro firme para arrastrar el carro una vez decidida la ruta.",
    historia_dinosaurio: "Iguan se opuso firmemente a mudar la reserva de huevos al cañón de vientos. Dibujó mapas del viento y, aunque la asamblea decidió mudar la reserva allí por votación, Iguan fue el primero en tejer mantas de paja gruesa para sellar las grietas de viento del nuevo nido.",
    ejemplo_dinosaurios: {
      decision_correcta: "Exponer tus dudas con esquemas claros y luego ayudar a colocar las vigas del nido nuevo.",
      decision_incorrecta: "Aprobar el proyecto de nido con flojera y luego reírte cuando sople frío en el cañón."
    },
    aplicacion_laboral: "Si crees que la fecha de lanzamiento propuesta es irreal, lo dices en la junta con datos del equipo; si se decide mantener la fecha, trabajas al máximo para cumplir el hito.",
    ejemplo_vida_diaria: "Cuando tu familia elige un destino de vacaciones que no era tu primera opción, dejas de quejarte y organizas actividades divertidas para que todos la pasen increíble.",
    resumen_final: {
      hacer: "Sé valiente para disentir de forma oportuna y argumentada.",
      evitar: "Guardar silencio por comodidad o boicotear los proyectos aprobados que no te gustan.",
      recordar: "El debate maduro nos fortalece; la desunión pasiva nos destruye de forma silenciosa."
    },
    definicion_formal_amazon: "Leaders are obligated to respectfully challenge decisions when they disagree, even when doing so is uncomfortable or exhausting. Leaders have conviction and are tenacious. They do not compromise for the sake of social cohesion. Once a decision is determined, they commit wholly.",
    actividad_inmediata: {
      pregunta: "¿Cuál es el momento adecuado para comprometerse con un plan según este principio?",
      opcion_a: {
        texto: "Una vez que el debate ha cerrado y el equipo ha tomado una decisión final, aportando tu energía al 100% para su éxito.",
        correcta: true,
        feedback: "¡Fantástico! Ese es el equilibrio perfecto entre la honestidad intelectual y la unión operativa del grupo."
      },
      opcion_b: {
        texto: "Solo si el plan elegido coincide exactamente con lo que tú sugeriste en tu turno.",
        correcta: false,
        feedback: "Eso es egocentrismo, lo cual debilita gravemente la cohesión del equipo de aventura."
      },
      opcion_c: {
        texto: "Desde el principio del debate, aceptando todo sin cuestionar para no herir susceptibilidades.",
        correcta: false,
        feedback: "Eso es falta de carácter, lo cual permite que el equipo cometa errores graves sin ser alertado."
      }
    }
  },
  {
    id: 13,
    enName: "Deliver Results",
    esName: "Entregar Resultados",
    guardianName: "Carnot",
    dinoType: "carnotaurus",
    dinoColor: "#9CD582",
    description: "Los líderes se enfocan en los insumos clave para su negocio y los entregan con la calidad adecuada y de manera oportuna.",
    narrativeMission: "Los huertos de frutas de sol de la comarca deben cosecharse antes del amanecer o se pudrirán en las ramas. Una plaga repentina de insectos y la fatiga del equipo complican la tarea. ¿Cómo asegura Carnot el éxito de la recolección?",
    options: [
      {
        text: "Reunirse a redactar un informe que detalle por qué los insectos y el cansancio impiden cosechar las frutas hoy.",
        isCorrect: false,
        outcome: "¡Oh, no! El informe quedó listo al amanecer, pero todas las frutas se pudrieron en las ramas."
      },
      {
        text: "Organizar un equipo nocturno hiperenfocado, delegar rutas ágiles de recolección y superar los imprevistos climáticos hasta completar la canasta de provisiones.",
        isCorrect: true,
        outcome: "¡Espectacular! La comarca celebró la gran cosecha de sol con abundancia gracias al empuje y enfoque de Carnot."
      },
      {
        text: "Cosechar únicamente las frutas bajas y dejar el resto argumentando que era demasiado peligroso escalar de noche.",
        isCorrect: false,
        outcome: "La cosecha parcial fue insuficiente para alimentar a las manadas refugiadas de la isla."
      }
    ],
    lessonSteps: [
      {
        title: "Enfoque en los Resultados",
        desc: "Las buenas intenciones o las explicaciones elocuentes no alimentan a la comarca. Un líder se define por su capacidad de superar las dificultades del camino y cumplir con los compromisos acordados.",
        example: "Carnot utiliza faroles de resina para iluminar las ramas altas durante la noche de cosecha."
      },
      {
        title: "Ejecución sin Excusas",
        desc: "Correcto: Entregar el módulo de pagos funcionando a tiempo a pesar de la renuncia inesperada de un programador clave.<br>Incorrecto: Culpar a la mala suerte por el retraso de dos meses en tu proyecto de software.",
        example: "Los imprevistos son parte de la aventura; superarlos es tu deber de líder."
      }
    ],
    interviewQuestion: "Cuéntame sobre una ocasión en la que tuviste que cumplir con una meta ambiciosa a pesar de enfrentar obstáculos inesperados y desanimadores en tu camino.",
    en: "Deliver Results",
    es: "Entregar Resultados",
    concept_simple: "No te quedes a mitad de camino dando explicaciones de por qué no se pudo. Organízate, supera los contratiempos con ingenio y entrega un trabajo completo, funcional y de calidad en el tiempo prometido.",
    en_pocas_palabras: "La victoria se mide por las canastas llenas de cosecha real, no por los planes escritos.",
    historia_dinosaurio: "Carnot lideró el replanteamiento del muro de contención del río bajo una tormenta torrencial. Cuando las palas normales se quebraron por el lodo espeso, organizó brigadas de transporte manual de piedras de río, completando la muralla justo antes de la crecida.",
    ejemplo_dinosaurios: {
      decision_correcta: "Adaptarse de inmediato al lodo y cargar las piedras del río con la espalda firme.",
      decision_incorrecta: "Sentarse bajo las hojas secas a esperar que deje de llover mientras la corriente sube."
    },
    aplicacion_laboral: "Si la API de cobro cambió a último momento, adaptas los parámetros rápidos en lugar de posponer la entrega de tu aplicación por una semana.",
    ejemplo_vida_diaria: "Si te comprometiste a pintar la cerca de tu abuela y se te acaba el color azul, vas de inmediato a buscar verde o blanco para terminar de proteger la madera antes de que llueva.",
    resumen_final: {
      hacer: "Mantén tu enfoque láser en completar los hitos prometidos superando el ruido del camino.",
      evitar: "Aceptar explicaciones cómodas que justifiquen el estancamiento o la falta de avance real.",
      recordar: "El mundo de la aventura recompensa la resiliencia y la entrega oportuna del Cristal de la Victoria."
    },
    definicion_formal_amazon: "Leaders focus on the key inputs for their business and deliver them with the right quality and in a timely fashion. Despite setbacks, they rise to the occasion and never settle.",
    actividad_inmediata: {
      pregunta: "¿Qué caracteriza al líder que aplica el principio de Entregar Resultados?",
      opcion_a: {
        texto: "Asumir la responsabilidad, enfocarse en la calidad, sortear los imprevistos de forma ágil y completar la meta prometida a tiempo.",
        correcta: true,
        feedback: "¡Formidable! Esa actitud resiliente y orientada al logro inspira y sostiene a toda la comarca."
      },
      opcion_b: {
        texto: "Elaborar una lista elegante de razones técnicas de por qué el proyecto falló debido a factores externos.",
        correcta: false,
        feedback: "Las excusas, aunque parezcan razonables, no reemplazan el valor del trabajo completado con éxito."
      },
      opcion_c: {
        texto: "Entregar un trabajo incompleto o lleno de fallas técnicas para deshacerte rápido de la tarea.",
        correcta: false,
        feedback: "La entrega de baja calidad no es un resultado real; tarde o temprano dañará el proyecto."
      }
    }
  },
  {
    id: 14,
    enName: "Strive to be Earth's Best Employer",
    esName: "Esforzarse por ser el Mejor Empleador de la Tierra",
    guardianName: "Ovir",
    dinoType: "oviraptor",
    dinoColor: "#FFF9E7",
    description: "Los líderes trabajan todos los días para crear un entorno de trabajo más seguro, productivo, de alto rendimiento y diverso.",
    narrativeMission: "Los dinosaurios constructores están exhaustos por las largas jornadas de defensa de la Fortaleza. La fatiga provoca errores críticos en las murallas de piedra y desánimo general. ¿Qué hace Ovir para velar por ellos?",
    options: [
      {
        text: "Exigirles que trabajen más duro porque la seguridad nacional de la comarca está por encima del cansancio individual.",
        isCorrect: false,
        outcome: "¡Triste! Varios constructores enfermaron gravemente y las murallas sufrieron fallas de nivelación."
      },
      {
        text: "Diseñar turnos de guardia saludables, establecer estanques de agua dulce para refrescarse y crear un altar de reconocimiento para motivar su valioso esfuerzo.",
        isCorrect: true,
        outcome: "¡Victoria! El equipo de constructores recuperó el entusiasmo, las murallas se levantaron perfectas y la comarca prosperó en armonía."
      },
      {
        text: "Darles raíces dulces azucaradas para mantenerlos despiertos toda la noche sin descansar de verdad.",
        isCorrect: false,
        outcome: "La energía artificial duró unas pocas horas antes de provocar un colapso de fatiga masivo en el grupo."
      }
    ],
    lessonSteps: [
      {
        title: "El Bienestar de la Manada",
        desc: "Un verdadero guardián de la Fortaleza comprende que los sistemas más robustos están hechos de personas. Cuidar de tu manada, garantizar su seguridad física y mental, y fomentar su crecimiento no es una debilidad; es la clave del alto rendimiento sostenible.",
        example: "Ovir supervisa los suministros de agua y el calor de las cuevas de descanso de los canteros."
      },
      {
        title: "Fomentar un Entorno Seguro",
        desc: "Correcto: Organizar reuniones de feedback técnico respetuoso donde todos se sientan escuchados y valorados por igual.<br>Incorrecto: Fomentar la rivalidad desmedida y tolerar el maltrato profesional en los chats de equipo.",
        example: "El éxito de un proyecto no debe justificar la desatención del equipo humano."
      }
    ],
    interviewQuestion: "Cuéntame sobre una ocasión en la que lideraste una iniciativa para mejorar el ambiente de trabajo, la seguridad o la motivación de tus compañeros de proyecto. ¿Qué lograste?",
    en: "Strive to be Earth's Best Employer",
    es: "Esforzarse por ser el Mejor Empleador de la Tierra",
    concept_simple: "Ayuda a que tu equipo se sienta seguro, respetado, motivado y con un claro camino de crecimiento en su aventura diaria. Escucha sus necesidades con empatía y defiende su bienestar.",
    en_pocas_palabras: "La grandeza de una fortaleza se mide por la felicidad de sus constructores.",
    historia_dinosaurio: "Ovir notó que los jóvenes recolectores se lastimaban las garras con la roca afilada. Diseñó dedales protectores de cuero de helecho grueso y organizó círculos de estiramiento muscular bajo la sombra del sauce gigante antes de iniciar la jornada.",
    ejemplo_dinosaurios: {
      decision_correcta: "Dotar de equipo de seguridad y pausas de hidratación a las brigadas forestales.",
      decision_incorrecta: "Gritarles que aguanten el dolor porque la meta de leña debe cumplirse hoy sí o sí."
    },
    aplicacion_laboral: "Si ves que tu compañero de equipo está saturado de tareas y se le nota agotado, le ofreces ayuda para depurar su lista en lugar de exigirle más reportes de estado.",
    ejemplo_vida_diaria: "Cuando organizas una mudanza compartida con tus amigos, compras suficiente agua, provees bocadillos y te aseguras de que nadie cargue cosas excesivamente pesadas que puedan lesionar su espalda.",
    resumen_final: {
      hacer: "Promueve el respeto mutuo, la empatía, el desarrollo personal y la inclusión en todas tus misiones.",
      evitar: "Priorizar el avance técnico ignorando el desgaste de tus compañeros de aventura.",
      recordar: "El liderazgo ejemplar busca el alto rendimiento sostenible, no la explotación a corto plazo de los talentos."
    },
    definicion_formal_amazon: "Leaders work every day to create a safer, more productive, higher performing, more diverse, and more just work environment. They lead with empathy, have fun at work, and make it easy for others to have fun. Leaders ask themselves: Are my fellow employees growing? Are they empowered? Are they ready for what’s next?",
    actividad_inmediata: {
      pregunta: "¿Cómo se fomenta un ambiente de alto rendimiento y bienestar mutuo?",
      opcion_a: {
        texto: "Estableciendo metas claras y ambiciosas, brindando retroalimentación empática, asegurando la seguridad psicológica y celebrando el esfuerzo colectivo.",
        correcta: true,
        feedback: "¡Excelente! Es la única forma de consolidar un equipo leal, creativo, motivado y capaz de grandes logros."
      },
      opcion_b: {
        texto: "Monitoreando el mouse de tus programadores cada minuto para asegurar que no se detengan nunca.",
        correcta: false,
        feedback: "Eso es microgestión invasiva, lo cual destruye la creatividad, la confianza y ahuyenta al talento calificado."
      },
      opcion_c: {
        texto: "Ignorando las quejas del equipo sobre el maltrato de un socio porque tiene buenas métricas de entrega.",
        correcta: false,
        feedback: "Eso destruye la cultura, promueve la toxicidad y provoca el colapso operativo del proyecto."
      }
    }
  },
  {
    id: 15,
    enName: "Success and Scale Bring Broad Responsibility",
    esName: "El Éxito y la Escala Traen Gran Responsabilidad",
    guardianName: "Giga",
    dinoType: "giganotosaurus",
    dinoColor: "#BEE9E8",
    description: "Empezamos en un garaje, pero ahora somos grandes. El impacto de nuestras decisiones afecta a toda la isla y debemos ser responsables con el entorno.",
    narrativeMission: "La Fortaleza de la comarca es ahora la más grande y próspera de todo el archipiélago de la isla. Sin embargo, su enorme demanda de madera para calefacción está dejando sin bosques a las manadas de herbívoros vecinas. ¿Qué hace Giga?",
    options: [
      {
        text: "Ignorar las quejas de las manadas pequeñas porque la Fortaleza más grande merece todos los recursos para su defensa.",
        isCorrect: false,
        outcome: "¡Tragedia! La falta de árboles provocó una severa erosión del suelo, deslaves y la enemistad de las islas vecinas."
      },
      {
        text: "Implementar un programa de reforestación masiva en toda la isla y compartir tecnologías hidráulicas de calor con las aldeas más pequeñas de la zona.",
        isCorrect: true,
        outcome: "¡Soberbio! El archipiélago entero prosperó, el suelo se recuperó fuerte y Giga consolidó una alianza pacífica e indestructible."
      },
      {
        text: "Construir murallas más altas para no escuchar las quejas de los vecinos de los valles desérticos.",
        isCorrect: false,
        outcome: "Las murallas no evitaron las tormentas de polvo provocadas por la deforestación del valle."
      }
    ],
    lessonSteps: [
      {
        title: "La Responsabilidad del Gigante",
        desc: "El éxito individual o corporativo no ocurre en el vacío. Cuando creces en tamaño e impacto, tu huella ambiental y social también aumenta. Debes actuar con extrema conciencia de cómo tus pisadas afectan al ecosistema de toda la comarca.",
        example: "Giga destina un tercio de las canteras a la preservación del hábitat natural silvestre."
      },
      {
        title: "Impacto Global y Sostenibilidad",
        desc: "Correcto: Utilizar proveedores de energía limpia para tus servidores en la nube para reducir la huella de carbono de tu software masivo.<br>Incorrecto: Arrojar aguas residuales químicas al río local justificando que tu fábrica de chips genera empleo.",
        example: "Los líderes cuidan de su comunidad y del planeta que los sostiene."
      }
    ],
    interviewQuestion: "Cuéntame sobre algún proyecto en el que consideraste el impacto ético, social o ambiental a largo plazo de tu trabajo. ¿Cómo equilibraste los beneficios técnicos con la responsabilidad social?",
    en: "Success and Scale Bring Broad Responsibility",
    es: "El Éxito y la Escala Traen Gran Responsabilidad",
    concept_simple: "Acepta que el éxito y la escala te obligan a ser extremadamente cuidadoso con tu entorno. Usa tus recursos colosales para ayudar a las comunidades pequeñas, conservar la naturaleza y dejar un legado positivo en la isla.",
    en_pocas_palabras: "Entre más alta es tu cumbre, más sombra e impacto proyectas sobre el valle.",
    historia_dinosaurio: "Giga, el coloso de la isla, notó que cada una de sus pisadas aplastaba nidos de helechos raros. Diseñó rutas de tránsito exclusivas sobre arena rocosa y financió la creación de un vivero botánico comunal para reponer las especies frágiles del bosque.",
    ejemplo_dinosaurios: {
      decision_correcta: "Trazar caminos de tránsito sobre rocas para no aplastar la flora delicada del prado.",
      decision_incorrecta: "Caminar por cualquier lado silbando alegremente mientras rompes los nidos silvestres del valle."
    },
    aplicacion_laboral: "Al programar una aplicación financiera masiva, te aseguras de que el diseño sea totalmente accesible para personas con discapacidades visuales o de navegación.",
    ejemplo_vida_diaria: "Si tu negocio casero de repostería tiene éxito y vendes cientos de pasteles a la semana, dejas de usar cajas de plástico desechables y las cambias por cartón biodegradable.",
    resumen_final: {
      hacer: "Considera siempre el impacto ético y ecológico antes de escalar la producción de tus sistemas.",
      evitar: "Adoptar una actitud de prepotencia, asumiendo que las leyes o los límites del entorno no aplican para ti debido a tu tamaño.",
      recordar: "El fin no justifica los medios; la grandeza perdurable se forja respetando a cada criatura del archipiélago."
    },
    definicion_formal_amazon: "We started in a garage, but we’re no longer there. We are big, we impact the world, and we are far from perfect. We must be humble and thoughtful about even the secondary effects of our actions. Our local communities, planet, and future generations need us to be better every day.",
    actividad_inmediata: {
      pregunta: "¿Qué significa liderar con el principio de Éxito y Escala en la era moderna?",
      opcion_a: {
        texto: "Diseñar con una perspectiva holística de sustentabilidad, diversidad y respeto social, asumiendo la huella del proyecto.",
        correcta: true,
        feedback: "¡Fantástico! Ese compromiso ético garantiza que el progreso de tu comarca sume valor real para todo el planeta."
      },
      opcion_b: {
        texto: "Optimizar las ganancias de la empresa ocultando el desperdicio tóxico en los países en desarrollo.",
        correcta: false,
        feedback: "Eso es un delito ético grave que destruirá la reputación, acarreará sanciones de ley y dañará vidas inocentes."
      },
      opcion_c: {
        texto: "Dejar que el gobierno solucione todos los problemas ambientales mientras tú te enfocas en facturar más gemas.",
        correcta: false,
        feedback: "El verdadero liderazgo asume su corresponsabilidad y actúa de forma proactiva como guardián de su comunidad."
      }
    }
  }
];

export const EDUCATIONAL_PRINCIPLES: LeadershipPrinciple[] = [...AMAZON_PRINCIPLES];
