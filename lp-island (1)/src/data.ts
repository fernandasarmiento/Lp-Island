/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { LeadershipPrinciple } from "./types";

export const LEADERSHIP_PRINCIPLES: LeadershipPrinciple[] = [
  {
    id: 0,
    enName: "Customer Obsession",
    esName: "Obsesión por el Cliente",
    guardianName: "Tricy",
    dinoType: "tricy",
    dinoColor: "#F6B2B2",
    description: "Los líderes comienzan con el cliente y trabajan hacia atrás de forma obsesiva para ganarse su confianza.",
    narrativeMission: "Una violenta tormenta está por llegar a las praderas. Tricy debe decidir cómo distribuir el alimento cosechado para proteger primero a las crías más jóvenes y vulnerables de la manada. ¿Qué acción decide tomar?",
    options: [
      {
        text: "Almacenar la comida en el refugio principal de los líderes adultos para garantizar la defensa externa primero.",
        isCorrect: false,
        outcome: "¡Oh, no! Las crías pasaron frío y hambre durante la tormenta. Los padres perdieron la confianza en tu liderazgo."
      },
      {
        text: "Diseñar un sistema de distribución móvil llevando raciones directamente a los nidos de las crías antes de que el clima empeore.",
        isCorrect: true,
        outcome: "¡Brillante! Todas las crías estuvieron a salvo y nutridas. La manada celebra tu enfoque obsesivo en proteger a los más necesitados."
      },
      {
        text: "Esperar a que el consejo de ancianos debata las porciones individuales de alimento al día siguiente.",
        isCorrect: false,
        outcome: "¡Demasiado tarde! La tormenta azotó la zona antes del debate y se perdieron provisiones clave."
      }
    ],
    lessonSteps: [
      {
        title: "¿Qué es Customer Obsession?",
        desc: "Consiste en comenzar cada decisión o diseño pensando en el cliente final y organizar todo el trabajo hacia atrás. El cliente es el centro de gravedad de todo.",
        example: "Tricy prioriza la nutrición de las crías porque son los clientes con mayores necesidades de atención en la isla."
      },
      {
        title: "Caso de Estudio y Enfoque Real",
        desc: "Correcto: Optimizar el tiempo de carga de tu software basándote directamente en quejas de clientes reales.<br>Incorrecto: Construir una característica súper compleja que nadie pidió solo porque al equipo de desarrollo le pareció 'divertida'.",
        example: "Escuchar activamente el feedback de los usuarios en lugar de asumir lo que necesitan."
      }
    ],
    interviewQuestion: "Cuéntame sobre una ocasión en la que fuiste más allá de tu deber para resolver el problema de un cliente. ¿Cuál era el problema y qué hiciste?",
    en: "Customer Obsession",
    es: "Obsesión por el Cliente",
    concept_simple: "Todo lo que diseñes o decidas debe empezar pensando en qué le duele o qué necesita la persona real que usará tu trabajo. No inventes cosas complejas solo porque a ti te gustan; primero pregúntale a tu usuario.",
    en_pocas_palabras: "El usuario es el sol alrededor del cual gira todo tu trabajo.",
    historia_dinosaurio: "Una fuerte helada amenaza los pastizales de la isla. Nuestra triceratops guardiana Tricy se da cuenta de que las crías pequeñas tienen frío y hambre. En lugar de guardar el alimento en el fuerte de los líderes adultos, Tricy diseña un trineo de distribución rápida para llevar raciones de bayas calientes directamente a cada nido infantil.",
    ejemplo_dinosaurios: {
      decision_correcta: "Llevar la comida caliente directo a los nidos vulnerables de las crías.",
      decision_incorrecta: "Discutir en una mesa de ancianos por tres días qué tipo de fruta les gusta más mientras los nidos se congelan."
    },
    aplicacion_laboral: "Si los usuarios de tu aplicación se quejan de que el botón de pago falla, dejas de lado la nueva función vistosa que estabas programando para sentarte a corregir ese botón de inmediato.",
    ejemplo_vida_diaria: "Cuando planeas una cena para tus amigos, les preguntas si alguno es alérgico o vegetariano antes de comprar los ingredientes, en lugar de cocinar lo que a ti te gusta.",
    resumen_final: {
      hacer: "Empieza investigando qué necesita tu cliente real y planifica hacia atrás.",
      evitar: "Asumir que sabes lo que la gente quiere sin haber hablado nunca con ellos.",
      recordar: "La confianza de tus usuarios se gana con mil buenas acciones y se pierde con una sola mentira."
    },
    definicion_formal_amazon: "Leaders start with the customer and work backwards. They work vigorously to earn and keep customer trust. Although leaders pay attention to competitors, they obsess over customers.",
    actividad_inmediata: {
      pregunta: "¿Cuál es la mejor manera de empezar un nuevo proyecto según la obsesión por el cliente?",
      opcion_a: {
        texto: "Preguntar a los usuarios reales qué problemas tienen hoy y construir la solución desde ahí.",
        correcta: true,
        feedback: "¡Exacto! Así es como aseguras que tu esfuerzo realmente sirva para algo y resuelva un problema real."
      },
      opcion_b: {
        texto: "Escribir código súper complejo con las tecnologías de moda para impresionar a tus colegas.",
        correcta: false,
        feedback: "¡Cuidado! A los usuarios no les importa qué tecnología usas, sino si les resuelves la vida o no."
      },
      opcion_c: {
        texto: "Esperar a ver qué hace tu competidor directo para copiar exactamente su diseño.",
        correcta: false,
        feedback: "Copiar te mantiene atrás. Es mejor obsesionarse con tus propios clientes que preocuparse de la competencia."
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
    description: "Los líderes son dueños. Piensan a largo plazo y nunca sacrifican el valor total por resultados efímeros.",
    narrativeMission: "El gran puente de troncos que conecta los valles de pastoreo se está agrietando de forma alarmante. Rex nota el daño pero no es la 'zona de patrulla' asignada a su propia manada. ¿Qué hace?",
    options: [
      {
        text: "Ignorar el puente para no invadir áreas ajenas ni retrasar sus tareas personales de recolección.",
        isCorrect: false,
        outcome: "¡Peligro! El puente colapsó días después dejando a la mitad de la isla aislada sin pastos frescos."
      },
      {
        text: "Detenerse inmediatamente, recolectar madera de pino fuerte de la zona y reparar las grietas principales antes de continuar.",
        isCorrect: true,
        outcome: "¡Estupendo! Rex actuó como verdadero dueño de la isla, asegurando que el puente resistiera para beneficio de todas las especies."
      },
      {
        text: "Escribir un reclamo formal en una tablilla de arcilla y esperar a que el consejo de vigías se encargue en su próximo turno.",
        isCorrect: false,
        outcome: "El trámite tomó dos semanas en el consejo, tiempo suficiente para que el puente se volviera completamente intransitable."
      }
    ],
    lessonSteps: [
      {
        title: "¿Qué es Ownership?",
        desc: "Los líderes piensan a largo plazo. Actúan en beneficio de toda la empresa y de todos sus clientes, sin limitarse a su propio departamento o rol. Nunca dicen 'ese no es mi trabajo'.",
        example: "Rex repara el puente de troncos porque comprende que el colapso del mismo afectará el suministro de recursos de todo el ecosistema."
      },
      {
        title: "Caso de Estudio y Enfoque Real",
        desc: "Correcto: Corregir un error de seguridad crítico en la pasarela de pagos apenas lo descubres, aunque no lo haya programado tu equipo.<br>Incorrecto: Ignorar alertas de servidores caídos durante tu fin de semana porque consideras que 'le toca al guardia de turno'.",
        example: "Hacerte responsable del éxito global y no solo de tu pequeña parcela de código."
      }
    ],
    interviewQuestion: "Cuéntame sobre una vez que asumiste la responsabilidad de un problema fuera de tu área de responsabilidad directa. ¿Por qué lo hiciste y cómo lo resolviste?",
    en: "Ownership",
    es: "Sentido de Propiedad",
    concept_simple: "Actúa como si fueras el dueño de todo el negocio. No te limites a cumplir con tu pequeña tarea asignada; si ves algo roto en el camino, hazte cargo de las cosas aunque nadie te lo pida.",
    en_pocas_palabras: "Nunca digas 'ese no es mi trabajo'.",
    historia_dinosaurio: "Nuestros valles de pastoreo están conectados por un viejo puente de troncos que empieza a crujir peligrosamente. Aunque ese puente no está en la zona asignada a Rex, él decide detener su marcha, buscar troncos de pino resistentes y reparar las grietas en vez de mirar hacia otro lado.",
    ejemplo_dinosaurios: {
      decision_correcta: "Detenerse a arreglar el puente común para que no se caiga mañana.",
      decision_incorrecta: "Cruzar rápido y decir 'que lo repare la manada vecina, yo solo vengo a recolectar bayas'."
    },
    aplicacion_laboral: "Si encuentras una falla de seguridad en el sistema de cobro, la reportas y ayudas a solucionarla aunque no seas parte del equipo de seguridad informática.",
    ejemplo_vida_diaria: "Si ves que el tacho de basura de la cocina de tu casa o departamento compartido está lleno, lo vacías tú mismo en vez de esperar a que le toque al siguiente.",
    resumen_final: {
      hacer: "Piensa a largo plazo y defiende el bien de todo el equipo.",
      evitar: "Poner excusas o decir que un problema no te corresponde porque no está en tu descripción de tareas.",
      recordar: "Un verdadero líder asume la responsabilidad de dejar las cosas mejor de como las encontró."
    },
    definicion_formal_amazon: "Leaders are owners. They think long term and don’t sacrifice long-term value for short-term results. They act on behalf of the entire company, beyond just their own team. They never say 'that’s not my job.'",
    actividad_inmediata: {
      pregunta: "Descubres un error grave en la base de datos que está afectando a los clientes, pero tú estás en el equipo de diseño visual. ¿Qué haces?",
      opcion_a: {
        texto: "Ignorarlo porque tu trabajo es el diseño y no quieres interferir con los programadores.",
        correcta: false,
        feedback: "Si el barco se hunde, no importa si tu camarote está limpio. Todos perdemos."
      },
      opcion_b: {
        texto: "Avisar de inmediato al equipo responsable, aportar los detalles que viste y ofrecer tu ayuda para coordinar la solución.",
        correcta: true,
        feedback: "¡Excelente! Eso demuestra verdadero sentido de propiedad y compromiso con el cliente final."
      },
      opcion_c: {
        texto: "Quejarte con tus compañeros en la cafetería sobre lo mal que trabaja el equipo de programación.",
        correcta: false,
        feedback: "Quejarse no arregla nada. Los verdaderos líderes se enfocan en las soluciones."
      }
    }
  },
  {
    id: 2,
    enName: "Invent and Simplify",
    esName: "Inventar y Simplificar",
    guardianName: "Ptery",
    dinoType: "ptery",
    dinoColor: "#D1D5FF",
    description: "Los líderes esperan y requieren innovación y siempre buscan la forma de simplificar los procesos complejos.",
    narrativeMission: "Los nidos elevados de los Pterodáctilos necesitan agua fresca diariamente, pero subirla volando con conchas de caracol toma horas de fatiga. ¿Cómo innova Ptery?",
    options: [
      {
        text: "Exigir a los pterodáctilos más jóvenes que vuelen el doble de rápido cargando dos conchas al mismo tiempo.",
        isCorrect: false,
        outcome: "Varios jóvenes sufrieron caídas por cansancio extremo y el suministro general se redujo drásticamente."
      },
      {
        text: "Diseñar un ingenioso sistema de poleas hecho con lianas resistentes y rocas huecas que eleva grandes volúmenes de agua tirando desde el suelo.",
        isCorrect: true,
        outcome: "¡Extraordinario! Simplificaste una tarea extenuante en un juego de niños. Ahora hay abundante agua en las alturas y más tiempo para planear vuelos."
      },
      {
        text: "Recomendar que toda la colonia abandone las alturas seguras y viva en el suelo expuesto a depredadores.",
        isCorrect: false,
        outcome: "La manada bajó al suelo pero estuvo expuesta a ataques nocturnos constantes de carnívoros terrestres."
      }
    ],
    lessonSteps: [
      {
        title: "¿Qué es Invent and Simplify?",
        desc: "Consiste en buscar formas novedosas de resolver problemas tradicionales y, sobre todo, simplificar los procesos engorrosos. La genialidad está en hacer simple lo complejo.",
        example: "Ptery utiliza materiales rústicos de la isla para crear un elevador mechanical eficiente."
      },
      {
        title: "Caso de Estudio y Enfoque Real",
        desc: "Correcto: Reemplazar una planilla de reportes que requiere cinco firmas y tres horas de llenado por un script automatizado de un solo clic.<br>Incorrecto: Diseñar un sistema con microservicios complejos e innecesarios para una base de datos de solo cien registros.",
        example: "Evitar la burocracia técnica y buscar siempre la eficiencia elegante."
      }
    ],
    interviewQuestion: "Háblame de un proceso complejo que hayas simplificado o un problema difícil que hayas resuelto con una solución creativa pero sencilla.",
    en: "Invent and Simplify",
    es: "Inventar y Simplificar",
    concept_simple: "Siempre busca la manera más directa y fácil de resolver un problema difícil. No te dejes asustar por la complejidad; la verdadera genialidad está en quitar pasos innecesarios para que todo funcione más rápido.",
    en_pocas_palabras: "Haz las cosas fáciles, no difíciles.",
    historia_dinosaurio: "Los pterodáctilos se agotan cargando agua en conchas de caracol hasta sus nidos en lo alto de la montaña. En lugar de obligarlos a volar más rápido, Ptery diseña un elevador de agua usando lianas flexibles y recipientes de roca hueca, resolviendo la tarea de todo el día en minutos.",
    ejemplo_dinosaurios: {
      decision_correcta: "Construir una polea rústica que suba el agua sin esfuerzo físico.",
      decision_incorrecta: "Poner un látigo o castigos para obligar a los jóvenes a volar cargando el doble de peso."
    },
    aplicacion_laboral: "Crear un formulario automático de un solo clic que reemplace un reporte semanal aburrido que antes requería recolectar firmas de cinco gerentes distintos.",
    ejemplo_vida_diaria: "Crear un menú semanal fijo de almuerzos para no tener que decidir qué cocinar cada día ni hacer compras de último minuto.",
    resumen_final: {
      hacer: "Busca nuevas ideas en todos lados y simplifica lo complicado.",
      evitar: "Mantener un proceso enredado y lento solo porque 'siempre se ha hecho así'.",
      recordar: "El mejor diseño no es el que tiene más cosas, sino al que ya no le puedes quitar nada más."
    },
    definicion_formal_amazon: "Leaders expect and require innovation and invention from their teams and always find ways to simplify. They are externally aware, look for new ideas from everywhere, and are not limited by 'not invented here.'",
    actividad_inmediata: {
      pregunta: "Si un proceso administrativo de tu empresa tarda una semana entera y tiene 15 pasos, ¿qué deberías proponer?",
      opcion_a: {
        texto: "Contratar a 3 personas más para que hagan los 15 pasos más rápido.",
        correcta: false,
        feedback: "Agregar personas a un proceso roto solo lo hace más caro, no más inteligente."
      },
      opcion_b: {
        texto: "Revisar cada paso, eliminar los duplicados que no aportan valor y digitalizar el resto para reducir el proceso a 3 pasos rápidos.",
        correcta: true,
        feedback: "¡Excelente! Eso es inventar y simplificar para ahorrar tiempo valioso a todos."
      },
      opcion_c: {
        texto: "Dejarlo como está porque cambiar las reglas siempre genera quejas en la oficina.",
        correcta: false,
        feedback: "El miedo al cambio es el enemigo de la innovación. Los líderes desafían el status quo."
      }
    }
  },
  {
    id: 3,
    enName: "Are Right, A Lot",
    esName: "Tienen Razón, Mucho",
    guardianName: "Stegy",
    dinoType: "stegy_grad",
    dinoColor: "#9CD582",
    description: "Los líderes tienen buen juicio e intuición fuerte. Buscan diversas perspectivas y trabajan para desmentir sus propias creencias.",
    narrativeMission: "La manada debe cruzar un pantano cubierto por una densa niebla. Un estegosaurio joven sugiere una ruta alternativa no tradicional, pero la costumbre de los ancianos dice que la ruta larga de la costa es la única segura. ¿Qué decide Stegy?",
    options: [
      {
        text: "Rechazar de plano la sugerencia del joven por su falta de experiencia, manteniendo la ruta tradicional.",
        isCorrect: false,
        outcome: "La ruta tradicional estaba inundada por la marea alta, haciendo que la manada quedara atrapada toda la noche con frío."
      },
      {
        text: "Escuchar los argumentos del joven, medir la profundidad del fango con su cola pesada para verificar los datos y tomar la ruta óptima demostrada.",
        isCorrect: true,
        outcome: "¡Perfecto! Stegy demostró buen juicio al no cerrarse a sus propias creencias y verificar los datos con objetividad científica."
      },
      {
        text: "Cruzar el pantano corriendo directamente por el centro a gran velocidad sin medir el terreno.",
        isCorrect: false,
        outcome: "Varios dinosaurios se hundieron en arenas movedizas y requirieron un costoso rescate de varias horas."
      }
    ],
    lessonSteps: [
      {
        title: "¿Qué es Are Right, A Lot?",
        desc: "Tener razón no significa ser obstinado. Los líderes con excelente criterio escuchan todas las opiniones, cuestionan activamente sus propios sesgos y cambian de opinión cuando los datos demuestran otra realidad.",
        example: "Stegy mide la densidad geológica del fango en lugar de guiarse únicamente por mitos o su propia intuición."
      },
      {
        title: "Caso de Estudio y Enfoque Real",
        desc: "Correcto: Admitir que la dirección de diseño de tu producto estaba equivocada tras analizar las bajas conversiones en un experimento A/B.<br>Incorrecto: Continuar con un lanzamiento tecnológico deficiente solo para defender tu ego e idea inicial frente al equipo.",
        example: "Estar dispuesto a equivocarse rápido para llegar a la respuesta correcta."
      }
    ],
    interviewQuestion: "Describe una situación en la que tomaste una decisión importante basándote en datos que contradecían tu opinión original. ¿Cómo reaccionaste?",
    en: "Are Right, A Lot",
    es: "Tienen Razón, Mucho",
    concept_simple: "Tener buen criterio no significa saberlo todo desde el principio. Significa escuchar opiniones distintas a la tuya, buscar datos duros y estar muy dispuesto a cambiar de opinión si descubres que estabas equivocado.",
    en_pocas_palabras: "Cuestiona tus propias opiniones con datos reales.",
    historia_dinosaurio: "Para cruzar un pantano lleno de niebla, los ancianos insisten en usar el camino largo y rocoso por tradición. Un joven sugiere un atajo por el fango seco. Stegy no se cierra: mide la firmeza del barro con su cola pesada y, al confirmar que es seguro, guía a la manada por allí ahorrándoles horas de caminata.",
    ejemplo_dinosaurios: {
      decision_correcta: "Probar la firmeza del lodo con datos físicos antes de decidir el camino.",
      decision_incorrecta: "Gritar que los jóvenes no saben nada y marchar obligatoriamente por la ruta vieja inundada."
    },
    aplicacion_laboral: "Si creías que el color azul del botón traería más ventas, pero el experimento con datos demuestra que el botón verde vende el doble, aceptas el error de inmediato y cambias al verde sin defender tu orgullo.",
    ejemplo_vida_diaria: "Cuando estás convencido de que una calle está libre de tráfico, pero el GPS te muestra que hay un atasco enorme, le haces caso a la aplicación en lugar de insistir en tu ruta original.",
    resumen_final: {
      hacer: "Busca opiniones variadas y pon a prueba tus propias ideas con datos.",
      evitar: "Aferrarte a una decisión solo para no admitir delante de otros que estabas equivocado.",
      recordar: "Los mejores líderes tienen la mente abierta y se alegran de encontrar la verdad, aunque no sea su verdad."
    },
    definicion_formal_amazon: "Leaders are right a lot. They have strong judgment and good instincts. They seek diverse perspectives and work to disconfirm their beliefs.",
    actividad_inmediata: {
      pregunta: "¿Qué define a un líder que tiene razón la mayoría de las veces?",
      opcion_a: {
        texto: "Que nunca cambia de opinión bajo ninguna circunstancia para proyectar autoridad firme.",
        correcta: false,
        feedback: "Eso no es liderazgo, es terquedad. Los datos cambian y las decisiones inteligentes también."
      },
      opcion_b: {
        texto: "Que escucha activamente perspectivas distintas y cambia de postura rápidamente si los datos demuestran otra realidad.",
        correcta: true,
        feedback: "¡Brillante! El verdadero juicio se basa en la flexibilidad intelectual y la búsqueda de la verdad."
      },
      opcion_c: {
        texto: "Que toma decisiones al azar y siempre culpa a otros si las cosas salen mal.",
        correcta: false,
        feedback: "Evadir la responsabilidad es lo contrario de ser un líder respetable."
      }
    }
  },
  {
    id: 4,
    enName: "Learn and Be Curious",
    esName: "Aprender y Ser Curioso",
    guardianName: "Para",
    dinoType: "para_curious",
    dinoColor: "#FDE49C",
    description: "Los líderes nunca terminan de aprender y siempre buscan mejorar. Sienten curiosidad por nuevas posibilidades.",
    narrativeMission: "Para descubre una planta sumamente extraña con flores luminiscentes cerca de las oscuras cuevas de lava. Nadie la ha catalogado antes. ¿Cómo reacciona?",
    options: [
      {
        text: "Evitar acercarse por temor a que sea venenosa y prohibir a toda la manada que pase cerca.",
        isCorrect: false,
        outcome: "Se perdió la oportunidad de descubrir un recurso vital para la isla por miedo a lo desconocido."
      },
      {
        text: "Recolectar una pequeña muestra con cuidado, observar su comportamiento en la oscuridad y documentar sus propiedades terapéuticas.",
        isCorrect: true,
        outcome: "¡Fantástico! Tu curiosidad llevó al descubrimiento de que la savia de esta flor brilla en la oscuridad y acelera la cicatrización de heridas."
      },
      {
        text: "Arrancar todas las flores de inmediato para despejar el camino sin investigar más.",
        isCorrect: false,
        outcome: "Destruiste un recurso único y la colonia sigue sufriendo para iluminar los caminos nocturnos."
      }
    ],
    lessonSteps: [
      {
        title: "¿Qué es Learn and Be Curious?",
        desc: "Mantener siempre viva la sed de conocimiento. Los líderes sienten curiosidad por aprender nuevas tecnologías, metodologías o negocios, y buscan expandir sus horizontes de forma autodidacta.",
        example: "Para investiga la botánica prehistórica luminiscente para enriquecer la salud y visibilidad de su manada."
      },
      {
        title: "Caso de Estudio y Enfoque Real",
        desc: "Correcto: Dedicar unas horas semanales a estudiar Inteligencia Artificial para ver cómo puede mejorar los procesos de tu empresa.<br>Incorrecto: Negarte a usar un nuevo software de gestión de proyectos porque 'ya estás acostumbrado al viejo método manual'.",
        example: "Explorar terrenos desconocidos como catalizador de crecimiento profesional."
      }
    ],
    interviewQuestion: "Cuéntame sobre alguna habilidad que hayas aprendido por iniciativa propia recientemente. ¿Cómo la aplicaste en tu trabajo o proyectos?",
    en: "Learn and Be Curious",
    es: "Aprender y Ser Curioso",
    concept_simple: "Nunca dejes de hacer preguntas ni de estudiar cosas nuevas. El mundo cambia rápido y los líderes siempre están explorando herramientas, disciplinas y formas de trabajar diferentes para no quedarse atrás.",
    en_pocas_palabras: "Mantén tu mente activa y haz preguntas constantemente.",
    historia_dinosaurio: "Cerca de las cuevas de lava, Para encuentra una extraña flor que brilla con luz verde en la noche. Los demás le dicen que pase de largo, pero su curiosidad es mayor: la observa de cerca, investiga sus propiedades y descubre que su savia cura raspaduras y sirve para iluminar los caminos nocturnos de la manada.",
    ejemplo_dinosaurios: {
      decision_correcta: "Estudiar la planta luminosa con cuidado para descubrir sus utilidades.",
      decision_incorrecta: "Arrancar la planta o prohibir que la miren por miedo a aprender algo nuevo."
    },
    aplicacion_laboral: "Aprender a usar una herramienta nueva de inteligencia artificial por tu cuenta para ver si te ayuda a automatizar el llenado de planillas en tu oficina.",
    ejemplo_vida_diaria: "Tomar un curso en internet de carpintería básica o cocina italiana solo para aprender una habilidad manual que nunca habías explorado.",
    resumen_final: {
      hacer: "Busca oportunidades para aprender de otras áreas fuera de tu especialidad.",
      evitar: "Decir 'yo ya sé todo lo que necesito saber para mi puesto' y cerrar los ojos al futuro.",
      recordar: "La curiosidad es el motor que mantiene joven y ágil tu cerebro profesional."
    },
    definicion_formal_amazon: "Leaders are never done learning and always seek to improve themselves. They are curious about new possibilities and act to explore them.",
    actividad_inmediata: {
      pregunta: "Aparece un nuevo sistema de gestión en tu empresa que parece un poco difícil al principio. ¿Cómo reaccionas?",
      opcion_a: {
        texto: "Te quejas e intentas seguir usando tus viejos archivos de Excel a escondidas.",
        correcta: false,
        feedback: "Resistirse al cambio técnico frena tu crecimiento profesional y el de tu equipo."
      },
      opcion_b: {
        texto: "Te inscribes a los tutoriales, investigas el manual por tu cuenta y buscas formas de sacarle provecho.",
        correcta: true,
        feedback: "¡Excelente! Demuestras curiosidad y adaptabilidad ante las nuevas herramientas."
      },
      opcion_c: {
        texto: "Pides que otra persona haga esa parte del trabajo por ti para no tener que estudiarla.",
        correcta: false,
        feedback: "Evitar el aprendizaje limita tus habilidades y te vuelve dependiente de los demás."
      }
    }
  },
  {
    id: 5,
    enName: "Hire and Develop the Best",
    esName: "Contratar y Desarrollar a los Mejores",
    guardianName: "Diplo",
    dinoType: "pink_teacher",
    dinoColor: "#F6B2B2",
    description: "Los líderes elevan el estándar de rendimiento con cada contratación y promoción. Reconocen el talento excepcional.",
    narrativeMission: "Diplo lidera la escuela de vigías de la isla y necesita seleccionar a un nuevo centinela de acantilados. Hay dos postulantes: uno ágil pero muy distraído, y otro muy joven, algo lento pero con una atención al detalle impecable. ¿A quién elige?",
    options: [
      {
        text: "Elegir al ágil para resolver la vacante de inmediato y no tener que invertir tiempo entrenándolo.",
        isCorrect: false,
        outcome: "El vigía ágil se distrajo persiguiendo una mariposa y no dio aviso cuando un tiranosaurio entró al territorio de cría."
      },
      {
        text: "Seleccionar al joven detallista y asignarle un mentor experimentado para entrenar su resistencia y agilidad con paciencia.",
        isCorrect: true,
        outcome: "¡Espectacular! Con entrenamiento enfocado, el joven se convirtió en el centinela más seguro y valorado de la historia de la isla."
      },
      {
        text: "Decidir hacer las guardias él mismo para evitar el proceso de selección y capacitación de otros.",
        isCorrect: false,
        outcome: "Diplo colapsó por agotamiento crónico a los tres días, dejando las fronteras de la isla totalmente desprotegidas."
      }
    ],
    lessonSteps: [
      {
        title: "¿Qué es Hire and Develop the Best?",
        desc: "Los líderes contratan personas que son más inteligentes o capaces que el promedio del equipo. Además, asumen el rol activo de mentores para ayudar a otros a crecer profesionalmente.",
        example: "Diplo prefiere invertir en el desarrollo de habilidades de un dinosaurio con alta actitud que conformarse con resultados mediocres."
      },
      {
        title: "Caso de Estudio y Enfoque Real",
        desc: "Correcto: Recomendar para un ascenso a un miembro de tu equipo que ha superado las expectativas, brindándole coaching para su nuevo rol.<br>Incorrecto: Evitar contratar a candidatos brillantes por miedo a que opaquen tu posición o cuestionen tus decisiones.",
        example: "El buen líder mide su éxito en función del crecimiento de las personas que lidera."
      }
    ],
    interviewQuestion: "Háblame de una ocasión en la que ayudaste a un compañero de equipo o subordinado a desarrollarse profesionalmente. ¿Qué hiciste y cuál fue el resultado?",
    en: "Hire and Develop the Best",
    es: "Contratar y Desarrollar a los Mejores",
    concept_simple: "Atrae a personas talentosas al equipo y ayúdalas a crecer. Un buen líder no tiene miedo de rodearse de gente muy brillante; al contrario, dedica tiempo a entrenar, dar consejos y preparar a otros para el éxito.",
    en_pocas_palabras: "Sube la barra del equipo con cada nueva incorporación.",
    historia_dinosaurio: "Diplo busca un nuevo centinela para cuidar el valle. Hay un candidato rápido pero perezoso, y otro joven, lento, pero con una atención visual increíble. Diplo elige al joven detallista y le asigna un tutor experimentado. Con entrenamiento, el joven se convierte en el mejor centinela de la isla.",
    ejemplo_dinosaurios: {
      decision_correcta: "Elegir potencial de calidad y dedicar tiempo a entrenarlo para el éxito.",
      decision_incorrecta: "Contratar a cualquiera para llenar el hueco rápido y desentenderse de su formación."
    },
    aplicacion_laboral: "Cuando entra un compañero nuevo a la oficina, le das la bienvenida, le explicas cómo funciona el sistema y te ofreces a revisar sus primeros trabajos con paciencia.",
    ejemplo_vida_diaria: "Cuando enseñas a tu hijo o a un amigo a cocinar tu plato estrella, guiándolo paso a paso en vez de quitarle la cuchara para terminar rápido tú mismo.",
    resumen_final: {
      hacer: "Reconoce el talento excepcional y actúa como mentor de tus compañeros.",
      evitar: "Evitar contratar personas brillantes por miedo a que te quiten tu puesto o te opaquen.",
      recordar: "Los verdaderos líderes se miden por cuántos líderes logran formar a su alrededor."
    },
    definicion_formal_amazon: "Leaders raise the performance bar with every hire and promotion. They recognize exceptional talent, and willingly move them throughout the organization. Leaders develop leaders and take seriously their role in coaching others.",
    actividad_inmediata: {
      pregunta: "Eres jefe de un equipo y tienes la oportunidad de contratar a alguien que sabe programar mucho mejor que tú. ¿Qué haces?",
      opcion_a: {
        texto: "La contratas de inmediato porque su talento elevará la calidad de todo el equipo.",
        correcta: true,
        feedback: "¡Excelente! Los líderes inteligentes siempre buscan personas más hábiles que ellos para crecer juntos."
      },
      opcion_b: {
        texto: "Rechazas su postulación porque te preocupa que tus superiores vean que ella es más rápida que tú.",
        correcta: false,
        feedback: "Ese miedo debilita al equipo. Un buen líder brilla cuando su equipo brilla."
      },
      opcion_c: {
        texto: "La contratas pero le prohíbes hablar con la gerencia para mantener el control de la comunicación.",
        correcta: false,
        feedback: "Eso destruye la confianza y bloquea el desarrollo del talento."
      }
    }
  },
  {
    id: 6,
    enName: "Insist on the Highest Standards",
    esName: "Insistir en los Estándares más Altos",
    guardianName: "Pachy",
    dinoType: "pachy_standards",
    dinoColor: "#FFA45C",
    description: "Los líderes tienen estándares increíblemente altos. Buscan mejorar continuamente y garantizar la calidad óptima de todo lo que entregan.",
    narrativeMission: "El muro de contención contra el oleaje marino en el Arrecife de Coral está hecho de ramas delgadas y barro húmedo. Los ancianos dicen que es 'suficiente', pero se filtra agua constantemente. ¿Qué propone Pachy?",
    options: [
      {
        text: "Dejar el muro como está y simplemente rellenar las grietas con hojas secas cada vez que haya mareas altas.",
        isCorrect: false,
        outcome: "Durante el siguiente oleaje fuerte, el muro colapsó inundando por completo la guardería marina."
      },
      {
        text: "Desmontar el muro inestable y reconstruirlo con pesadas rocas de basalto y arcilla volcánica para garantizar resistencia eterna.",
        isCorrect: true,
        outcome: "¡Excelente decisión! Exigir una estructura de alta calidad protegió los nidos y de mostró que la seguridad no acepta parches temporales."
      },
      {
        text: "Pintar la superficie del barro con un bonito color verde para que se vea estéticamente agradable sin modificar su estructura.",
        isCorrect: false,
        outcome: "El muro se veía precioso, pero se desmoronó con la misma facilidad ante la primera ola seria."
      }
    ],
    lessonSteps: [
      {
        title: "¿Qué es Insist on the Highest Standards?",
        desc: "Los líderes nunca aceptan el 'así está bien' si saben que puede mejorarse. Establecen metas que parecen imposibles pero que aseguran que los entregables sean robustos, escalables y seguros a largo plazo.",
        example: "Pachy rechaza el muro de lodo porque sabe que solo una estructura de piedra sólida prevendrá desastres."
      },
      {
        title: "Caso de Estudio y Enfoque Real",
        desc: "Correcto: Postergar el lanzamiento de una app por 24 horas para solucionar un bug de visualización, entregando una interfaz pulida.<br>Incorrecto: Lanzar un código inestable y lleno de parches temporales argumentando que 'luego se arreglará en producción'.",
        example: "La excelencia técnica en el presente ahorra deudas y fallos en el futuro."
      }
    ],
    interviewQuestion: "Describe un momento en tu carrera donde tuviste que exigir un estándar de calidad muy alto a ti mismo o a tu equipo. ¿Cómo reaccionaron y cuál fue el resultado?",
    en: "Insist on the Highest Standards",
    es: "Insistir en los Estándares más Altos",
    concept_simple: "No te conformes con trabajos hechos a medias o 'parches' rápidos para salir del paso. Exígete a ti mismo y a tus compañeros una calidad excelente desde el inicio para evitar que aparezcan problemas graves en el futuro.",
    en_pocas_palabras: "La mediocridad es el enemigo silencioso de la calidad.",
    historia_dinosaurio: "El muro de contención del arrecife está hecho de ramitas y barro que gotean agua continuamente. Los ancianos dicen que 'con eso alcanza'. Pero Pachy insiste en desmontar la cerca inestable y levantar un muro masivo con rocas volcánicas pesadas. Cuando llega el monzón, la guardería infantil duerme a salvo.",
    ejemplo_dinosaurios: {
      decision_correcta: "Construir un muro de roca sólida desde el inicio para evitar inundaciones.",
      decision_incorrecta: "Tapar las grietas de barro con hojas secas y pintar el exterior de verde para que se vea bonito."
    },
    aplicacion_laboral: "Si ves que un botón en la aplicación móvil está ligeramente desalineado por 3 píxeles, te tomas el tiempo de corregir el código CSS antes de enviar el proyecto, en vez de decir 'nadie se va a dar cuenta'.",
    ejemplo_vida_diaria: "Cuando lavas los platos, repasas las copas para que queden sin manchas de agua en vez de guardarlas húmedas y opacas en la alacena.",
    resumen_final: {
      hacer: "Busca que tus entregables sean limpios, seguros y estables en el tiempo.",
      evitar: "Lanzar soluciones provisionales que sabes que van a fallar en unas semanas.",
      recordar: "Hacer las cosas bien a la primera toma tiempo, pero hacerlas mal dos veces cuesta el doble."
    },
    definicion_formal_amazon: "Leaders have relentlessly high standards — many people may think these standards are unreasonably high. Leaders are continually raising the bar and drive their teams to deliver high quality products, services, and processes.",
    actividad_inmediata: {
      pregunta: "Falta una hora para la entrega de un informe importante y notas que tres números de la tabla final están redondeados de forma incorrecta. ¿Qué decides hacer?",
      opcion_a: {
        texto: "Dejarlo pasar porque al final del informe es un detalle mínimo.",
        correcta: false,
        feedback: "Un pequeño error numérico puede restar toda la credibilidad a un análisis importante."
      },
      opcion_b: {
        texto: "Corregir los datos de origen de inmediato, regenerar la tabla y entregar los datos 100% exactos.",
        correcta: true,
        feedback: "¡Excelente! Insistir en los detalles demuestra tu compromiso inquebrantable con la precisión."
      },
      opcion_c: {
        texto: "Borrar la tabla para que nadie note el error numérico.",
        correcta: false,
        feedback: "Ocultar información relevante solo empeora los resultados y debilita tu profesionalismo."
      }
    }
  },
  {
    id: 7,
    enName: "Think Big",
    esName: "Pensar en Grande",
    guardianName: "Bronto",
    dinoType: "bronto_star",
    dinoColor: "#D1D5FF",
    description: "Pensar en pequeño es una profecía autocumplida. Crea y comunica una dirección audaz que inspire grandes resultados.",
    narrativeMission: "La península este de la isla está sufriendo una sequía devastadora y la comida escasea. El consejo propone que los dinosaurios viajen diariamente 10 kilómetros cargando bayas a pie. ¿Qué propone Bronto?",
    options: [
      {
        text: "Apoyar la propuesta de carga diaria y motivar a todos a entrenar piernas para llevar más peso.",
        isCorrect: false,
        outcome: "El cansancio acumulado redujo la productividad general y las bayas recolectadas no daban abasto para todos."
      },
      {
        text: "Diseñar y excavar un gran canal de irrigación con compuertas de madera que desvíe agua del río principal para reforestar toda la península seca.",
        isCorrect: true,
        outcome: "¡Magnífico! Pensar a gran escala transformó un páramo seco en un oasis autosuficiente con comida ilimitada. ¡La isla prospera!"
      },
      {
        text: "Recomendar abandonar la península este y apiñar a todos los habitantes en las colinas del oeste.",
        isCorrect: false,
        outcome: "La sobrepoblación en el oeste agotó los recursos locales en menos de un mes, generando tensiones en la manada."
      }
    ],
    lessonSteps: [
      {
        title: "¿Qué es Think Big?",
        desc: "Pensar en grande consiste en resolver los problemas desde la raíz mediante visiones audaces que transformen el entorno a largo plazo, en lugar de aplicar soluciones transitorias y limitadas.",
        example: "Bronto diseña una infraestructura de canal de irrigación para cambiar de forma permanente el ecosistema de la península."
      },
      {
        title: "Caso de Estudio y Enfoque Real",
        desc: "Correcto: Crear una base de datos modular capaz de escalar a millones de usuarios en previsión de crecimiento global.<br>Incorrecto: Escribir un script con límites fijos que requiera ser reescrito por completo cada vez que ingresen diez clientes nuevos.",
        example: "Tener la audacia de plantear soluciones estructurales duraderas."
      }
    ],
    interviewQuestion: "Háblame de una idea o estrategia audaz que hayas propuesto y ejecutado con éxito en tu vida profesional. ¿Cómo inspiraste a otros a seguir esa visión?",
    en: "Think Big",
    es: "Pensar en Grande",
    concept_simple: "No te conformes con soluciones pequeñas e impersonales que solo sirven por un día. Busca la raíz de los problemas y atrévete a proponer ideas audaces y creativas que cambien las reglas del juego a largo plazo.",
    en_pocas_palabras: "Los planes audaces inspiran grandes transformaciones.",
    historia_dinosaurio: "Durante una gran sequía, la manada propone caminar diariamente 10 kilómetros cargando agua en la boca. Bronto dice ¡alto! En lugar de cansarse todos los días, propone usar la fuerza de sus colas gigantescas para excavar un gran canal de riego que lleve el agua del río directo al valle seco, reforestando el área para siempre.",
    ejemplo_dinosaurios: {
      decision_correcta: "Excavar un canal de agua estructural para revivir todo el bosque reseco.",
      decision_incorrecta: "Proponer que todos caminen más rápido cargando vasijas de barro en la cabeza."
    },
    aplicacion_laboral: "En vez de copiar y pegar manualmente 100 correos todos los lunes por la mañana, dedicas el viernes a programar una plantilla automatizada que lo haga sola para siempre.",
    ejemplo_vida_diaria: "Cuando ordenas tu cuarto, en vez de meter la ropa desordenada abajo de la cama, compras cajas organizadoras y etiquetas cada repisa para mantener el orden por meses.",
    resumen_final: {
      hacer: "Propón ideas ambiciosas y comunícalas con energía para motivar a tu equipo.",
      evitar: "Tomar el camino fácil y estrecho solo por pereza a diseñar algo más grande.",
      recordar: "Si apuntas a las estrellas, tal vez alcances la luna; si apuntas al suelo, seguro te quedarás ahí."
    },
    definicion_formal_amazon: "Thinking small is a self-fulfilling prophecy. Leaders create and communicate a bold direction that inspires results. They think differently and look around corners for ways to serve customers.",
    actividad_inmediata: {
      pregunta: "Tu equipo de atención al cliente recibe cientos de preguntas idénticas cada día. ¿Qué solución de 'Pensar en Grande' propones?",
      opcion_a: {
        texto: "Contratar a más agentes para que copien y peguen las respuestas a mano en turnos de 24 horas.",
        correcta: false,
        feedback: "Eso es pensar en pequeño y no resuelve la causa raíz de la saturación."
      },
      opcion_b: {
        texto: "Diseñar una sección de ayuda interactiva inteligente y un asistente automático que resuelva el 80% de las dudas recurrentes de inmediato.",
        correcta: true,
        feedback: "¡Fantástico! Eso soluciona el problema de raíz y libera tiempo de tu equipo para casos complejos."
      },
      opcion_c: {
        texto: "Desactivar la bandeja de entrada para que dejen de llegar preguntas molestas.",
        correcta: false,
        feedback: "Ignorar al usuario es la peor decisión posible y destruye tu negocio."
      }
    }
  },
  {
    id: 8,
    enName: "Bias for Action",
    esName: "Sesgo por la Acción",
    guardianName: "Velo",
    dinoType: "velo_action",
    dinoColor: "#77BE66",
    description: "La velocidad importa en los negocios. Muchas decisiones son reversibles y no requieren estudios extremos.",
    narrativeMission: "Un huevo de tiranosaurio está atrapado en un islote inestable en medio del río torrencial y el nivel del agua sube con rapidez alarmante. ¿Cómo reacciona Velo?",
    options: [
      {
        text: "Organizar un comité de estudio geológico de tres días para diseñar la balsa de rescate perfecta.",
        isCorrect: false,
        outcome: "¡Demasiada lentitud! El islote fue cubierto por el río antes de terminar la primera reunión del comité."
      },
      {
        text: "Calcular el cauce con la mirada, ponerse sus botas de salto y saltar ágilmente entre las rocas estables para rescatar el huevo de inmediato.",
        isCorrect: true,
        outcome: "¡Sensacional! Velo rescató el huevo segundos antes de que la corriente barriera el islote. Actuar rápido salvó una vida."
      },
      {
        text: "Esperar a que un dinosaurio de mayor tamaño asuma el riesgo y dé la orden de avance.",
        isCorrect: false,
        outcome: "Nadie tomó la iniciativa por temor y el huevo lamentablemente se perdió en la corriente."
      }
    ],
    lessonSteps: [
      {
        title: "¿Qué es Bias for Action?",
        desc: "Cuando no tienes toda la información, es mejor tomar una buena decisión rápido que quedarse sin hacer nada. Las decisiones se pueden corregir sobre la marcha.",
        example: "Velo arriesga un cruce inmediato porque sabe que la inacción garantiza la pérdida irreversible del recurso."
      },
      {
        title: "Caso de Estudio y Enfoque Real",
        desc: "Correcto: Desplegar una corrección de seguridad crítica en vivo para tapar un exploit, en lugar de esperar a la junta semanal de aprobaciones.<br>Incorrecto: Postergar por semanas el lanzamiento de una funcionalidad experimental que es 100% reversible ante el feedback de los usuarios.",
        example: "Tomar riesgos calculados y avanzar con agilidad e impulso."
      }
    ],
    interviewQuestion: "Cuéntame sobre una ocasión en la que tuviste que tomar una decisión de negocios crítica con información muy limitada y de forma inmediata. ¿Cuál fue el resultado?",
    en: "Bias for Action",
    es: "Sesgo por la Acción",
    concept_simple: "Cuando tienes un problema encima, el tiempo vale oro. No te quedes bloqueado analizando cada mínimo detalle; la mayoría de las decisiones se pueden corregir en el camino. Es mil veces mejor actuar rápido con criterio que no hacer nada por miedo.",
    en_pocas_palabras: "Cuando no tienes toda la información, es mejor tomar una buena decisión rápido que quedarse sin hacer nada.",
    historia_dinosaurio: "Un huevo de dinosaurio ha quedado atrapado en medio de la corriente de un río salvaje. En vez de convocar a una asamblea de tres días para diseñar la canoa perfecta, Velo se calza sus botas, salta de piedra en piedra con agilidad y lo rescata justo antes de que la corriente se lo lleve.",
    ejemplo_dinosaurios: {
      decision_correcta: "Saltar de inmediato entre las piedras para rescatar el huevo en riesgo.",
      decision_incorrecta: "Discutir en una asamblea teórica el flujo hidráulico del río mientras el nido se inunda."
    },
    aplicacion_laboral: "Si descubres que un enlace en el correo de promoción está roto, editas el enlace de inmediato en la plataforma de correo en vez de esperar a la reunión de gerentes del próximo lunes.",
    ejemplo_vida_diaria: "Si ves que el agua del lavamanos empieza a filtrarse por el piso, buscas un trapo y cierras la llave de paso en vez de buscar el teléfono de cinco plomeros recomendados en internet.",
    resumen_final: {
      hacer: "Toma decisiones con agilidad, especialmente si se pueden deshacer con facilidad.",
      evitar: "La inercia o el miedo a equivocarte que te impiden avanzar y probar ideas.",
      recordar: "La velocidad es una ventaja competitiva gigante en la vida y en el trabajo."
    },
    definicion_formal_amazon: "Speed matters in business. Many decisions and actions are reversible and do not need extensive study. We value calculated risk taking.",
    actividad_inmediata: {
      pregunta: "Tienes que lanzar una página web experimental de prueba y te falta un texto descriptivo menor al pie de página. ¿Qué haces?",
      opcion_a: {
        texto: "Lanzar la página web de inmediato con un borrador de texto sencillo y corregirlo por la tarde basándote en la reacción de la gente.",
        correcta: true,
        feedback: "¡Excelente! La decisión es 100% reversible y el lanzamiento temprano te da datos reales de inmediato."
      },
      opcion_b: {
        texto: "Esperar dos semanas a que el departamento de redacción de textos apruebe formalmente cada palabra.",
        correcta: false,
        feedback: "¡Muy lento! Perdiste dos semanas de aprendizaje práctico por un detalle estético minúsculo."
      },
      opcion_c: {
        texto: "Cancelar el lanzamiento por completo para evitar cualquier posible crítica menor.",
        correcta: false,
        feedback: "El miedo al feedback paraliza los negocios y te impide innovar."
      }
    }
  },
  {
    id: 9,
    enName: "Frugality",
    esName: "Frugalidad",
    guardianName: "Anky",
    dinoType: "anky_frugal",
    dinoColor: "#FDE49C",
    description: "Lograr más con menos. Las limitaciones de recursos fomentan el ingenio, el pensamiento autosuficiente y la invención.",
    narrativeMission: "La manada necesita refugios seguros para enfrentar la inminente temporada de monzones, pero la madera de pino es sumamente escasa en los páramos secos de Anky. ¿Cómo procede?",
    options: [
      {
        text: "Talar los escasos árboles frutales que alimentan a los dinosaurios para usarlos como vigas de madera.",
        isCorrect: false,
        outcome: "Los refugios resistieron, pero la manada sufrió de hambruna severa al quedarse sin fuentes de frutos silvestres."
      },
      {
        text: "Acondicionar las cuevas de piedra naturales existentes, sellando las entradas con lianas trenzadas y barro local para crear hogares cálidos.",
        isCorrect: true,
        outcome: "¡Soberbio! Anky demostró frugalidad extrema al resolver una crisis habitacional utilizando los recursos ya disponibles sin generar daños colaterales."
      },
      {
        text: "Pedir un préstamo de troncos pesados a las biomas del sur, prometiendo pagar con la mitad de las tierras de pasto.",
        isCorrect: false,
        outcome: "Los refugios se construyeron, pero la manada perdió sus valiosas áreas de alimentación debido al alto costo del préstamo."
      }
    ],
    lessonSteps: [
      {
        title: "¿Qué es Frugality?",
        desc: "No gastar recursos (tiempo, dinero, materiales) en cosas que no añaden valor directo al cliente. Las limitaciones estimulan el ingenio para encontrar soluciones simples y baratas pero muy efectivas.",
        example: "Anky optimiza la geografía y materiales locales para dar abrigo sin incurrir en deudas ecológicas."
      },
      {
        title: "Caso de Estudio y Enfoque Real",
        desc: "Correcto: Utilizar código abierto, automatizar procesos y optimizar las consultas de base de datos para no comprar servidores caros adicionales.<br>Incorrecto: Alquilar oficinas lujosas y gastar el presupuesto de marketing de tu startup antes de tener un producto funcional.",
        example: "Ser austero e inteligente para concentrar los recursos donde realmente marcan la diferencia."
      }
    ],
    interviewQuestion: "Cuéntame sobre una ocasión en la que tuviste que liderar un proyecto o resolver un problema con un presupuesto extremadamente limitado o escasez de recursos.",
    en: "Frugality",
    es: "Frugalidad",
    concept_simple: "Aprende a hacer más con menos. No necesitas presupuestos gigantes ni herramientas costosas para resolver un problema; la escasez de recursos despierta tu imaginación y te obliga a encontrar respuestas sencillas y súper efectivas.",
    en_pocas_palabras: "El ingenio brilla cuando los recursos faltan.",
    historia_dinosaurio: "Llega la temporada de monzones y la manada no tiene refugio en el páramo árido de Anky, donde casi no hay madera. En lugar de talar los escasos árboles frutales o endeudarse con otras manadas, Anky utiliza las cuevas de piedra naturales de la zona, reforzando las entradas con lodo seco y lianas tejidas.",
    ejemplo_dinosaurios: {
      decision_correcta: "Reforzar cuevas naturales ya existentes usando recursos locales gratis.",
      decision_incorrecta: "Talar los árboles frutales de la colonia para madera, provocando hambruna al mes siguiente."
    },
    aplicacion_laboral: "Utilizar herramientas de software libre y automatizaciones sencillas para organizar tus tareas de equipo en vez de comprar licencias carísimas que la empresa no necesita.",
    ejemplo_vida_diaria: "Organizar la mudanza de tu casa pidiendo cajas prestadas en la tienda de la esquina en vez de comprar cajas de plástico nuevas que solo usarás un día.",
    resumen_final: {
      hacer: "Optimiza lo que ya tienes a mano y evita gastos innecesarios.",
      evitar: "Creer que los problemas se solucionan únicamente inyectando dinero o contratando más personal.",
      recordar: "La sobriedad financiera te da libertad para innovar donde realmente vale la pena."
    },
    definicion_formal_amazon: "Accomplish more with less. Constraints breed resourcefulness, self-sufficiency, and invention. There are no extra points for growing headcount, budget size, or fixed expense.",
    actividad_inmediata: {
      pregunta: "Necesitas organizar un taller de capacitación para tu equipo y no tienes presupuesto para alquilar un salón. ¿Qué haces?",
      opcion_a: {
        texto: "Organizar el taller en la sala de juntas de la oficina, decorando con pizarra y materiales interactivos sencillos.",
        correcta: true,
        feedback: "¡Excelente! Lograste el mismo objetivo pedagógico sin gastar un centavo del presupuesto corporativo."
      },
      opcion_b: {
        texto: "Suspender la capacitación hasta que la empresa apruebe un fondo de miles de dólares para el alquiler de un hotel de lujo.",
        correcta: false,
        feedback: "Un líder busca soluciones alternativas, no bloquea el crecimiento por detalles estéticos de lujo."
      },
      opcion_c: {
        texto: "Cobrar una tarifa de entrada a tus propios compañeros de equipo para financiar el evento.",
        correcta: false,
        feedback: "Eso daña la cultura de colaboración y desmotiva al equipo por completo."
      }
    }
  },
  {
    id: 10,
    enName: "Earn Trust",
    esName: "Ganarse la Confianza",
    guardianName: "Pachy",
    dinoType: "trust_heart",
    dinoColor: "#F6B2B2",
    description: "Los líderes escuchan atentamente, hablan con franqueza y se autoevalúan de forma rigurosa, admitiendo sus errores abiertamente.",
    narrativeMission: "Pachy resbala accidentalmente en el bosque y rompe la sagrada tablilla de piedra donde estaban talladas las rutas de migración ancestrales de la tribu. Nadie lo vio. ¿Qué decide hacer?",
    options: [
      {
        text: "Enterrar los pedazos rotos bajo la arena y culpar discretamente a las fuertes corrientes del monzón.",
        isCorrect: false,
        outcome: "Se descubrió el engaño semanas después, dañando irremediablemente la reputación de Pachy ante toda la colonia."
      },
      {
        text: "Reunir al consejo, admitir su descuido de frente, disculparse y proponer tallar una nueva versión más duradera con arcilla cocida.",
        isCorrect: true,
        outcome: "¡Ejemplar! Pachy demostró honestidad radical. Al asumir su error y traer una solución superadora, la manada confía más que nunca en su liderazgo."
      },
      {
        text: "Dejar los pedazos de la tablilla tirados en el sendero y fingir sorpresa absoluta cuando alguien más los encuentre.",
        isCorrect: false,
        outcome: "La manada entró en pánico pensando que un depredador hostil había profanado la zona sagrada de la isla."
      }
    ],
    lessonSteps: [
      {
        title: "¿Qué es Earn Trust?",
        desc: "La confianza no se exige; se gana siendo transparente, admitiendo fallos con valentía y tratando a los demás con respeto absoluto. Significa ser riguroso con la verdad incluso cuando es incómodo.",
        example: "Pachy prioriza la honestidad a corto plazo porque entiende que el engaño destruye el tejido social del grupo."
      },
      {
        title: "Caso de Estudio y Enfoque Real",
        desc: "Correcto: Informar de inmediato a tu cliente que cometiste un fallo técnico que retrasará la entrega, mostrando el plan de acción para resolverlo.<br>Incorrecto: Ocultar una vulnerabilidad en tu base de datos esperando que los auditores externos nunca la descubran.",
        example: "Construir credibilidad duradera mediante la transparencia inquebrantable."
      }
    ],
    interviewQuestion: "Háblame de un error significativo que hayas cometido en el trabajo. ¿Cómo manejaste la situación con tu equipo y clientes para recuperar la confianza?",
    en: "Earn Trust",
    es: "Ganarse la Confianza",
    concept_simple: "Sé siempre honesto y transparente con tus acciones. Si cometes un error, admítelo rápido y de frente en lugar de buscar culpables. La gente respetará mucho más tu franqueza y tu propuesta de solución que tus excusas.",
    en_pocas_palabras: "Sé humilde para admitir tus fallas y honesto al hablar.",
    historia_dinosaurio: "Pachy resbala sin querer y rompe la sagrada tablilla de barro donde estaban dibujados los mapas de la manada. Nadie lo vio. Pachy traga saliva, reúne al grupo y dice de frente: 'Fue culpa mía, me tropecé. Pero ya estoy tallando una nueva tablilla más dura con arcilla'. La colonia admira su honestidad y confía en él más que antes.",
    ejemplo_dinosaurios: {
      decision_correcta: "Admitir el descuido de frente y proponer fabricar una tablilla mejor.",
      decision_incorrecta: "Enterrar las piezas bajo la arena y culpar en secreto al viento o a un animal nocturno."
    },
    aplicacion_laboral: "Si borras por accidente un archivo de la base de datos, lo dices de inmediato en el chat grupal y compartes el plan para recuperarlo, en lugar de fingir demencia.",
    ejemplo_vida_diaria: "Si rallas el coche de tu hermano mientras lo usabas, lo llamas por teléfono de inmediato para decírselo y ofrecer pagar el taller de pintura, en vez de estacionarlo de noche a escondidas.",
    resumen_final: {
      hacer: "Escucha con atención, habla claro y asume tus errores con madurez.",
      evitar: "Ocultar información o mentir para salvar tu reputación en el corto plazo.",
      recordar: "La credibilidad tarda una vida entera en ganarse y un segundo en destruirse."
    },
    definicion_formal_amazon: "Leaders listen attentively, speak candidly, and treat others respectfully. They are vocally self-critical, even when doing so is awkward or embarrassing. Leaders do not believe their or their team’s body odor smells of perfume. They benchmark themselves and their teams against the best.",
    actividad_inmediata: {
      pregunta: "Cometes un error que retrasa dos días el proyecto de un cliente muy importante. ¿Qué es lo primero que haces?",
      opcion_a: {
        texto: "Llamar al cliente de inmediato, explicar con total claridad qué falló, ofrecer disculpas y presentar las medidas que ya estás tomando para resolver el retraso.",
        correcta: true,
        feedback: "¡Fantástico! La transparencia brutal y proactiva es la mejor forma de proteger una relación comercial duradera."
      },
      opcion_b: {
        texto: "Inventar una mentira sobre un virus informático para que no piensen que fue culpa tuya.",
        correcta: false,
        feedback: "Si descubren la mentira, perderás al cliente y tu reputación profesional quedará arruinada."
      },
      opcion_c: {
        texto: "No decir nada y esperar a que el cliente se dé cuenta por sí mismo para responder recién ahí.",
        correcta: false,
        feedback: "La falta de comunicación proactiva genera ansiedad y destruye la confianza corporativa."
      }
    }
  },
  {
    id: 11,
    enName: "Dive Deep",
    esName: "Profundizar",
    guardianName: "Raptor",
    dinoType: "dive_deep",
    dinoColor: "#5D9C97",
    description: "Los líderes operan en todos los niveles, se mantienen conectados con los detalles y no descartan anomalías.",
    narrativeMission: "La laguna principal de agua dulce de la isla está perdiendo caudal misteriosamente. El consejo propone cavar un pozo nuevo costoso de inmediato. ¿Cómo actúa Raptor?",
    options: [
      {
        text: "Apoyar la excavación del pozo nuevo sin investigar, confiando en que el consejo sabe lo que hace.",
        isCorrect: false,
        outcome: "Se gastaron semanas de esfuerzo cavando un pozo que resultó estar seco. La crisis de agua empeoró."
      },
      {
        text: "Equiparse con su casco, subir montaña arriba auditando cada tramo del arroyo hasta descubrir un bloqueo de lodo subterráneo y removerlo.",
        isCorrect: true,
        outcome: "¡Impecable! Raptor profundizó en el problema físico real y descubrió que un derrumbe bloqueaba el canal. Al remover las piedras, el caudal volvió a su máximo nivel en minutos."
      },
      {
        text: "Sugerir esperar una semana a que empiece la temporada de lluvias para ver si el nivel se restablece solo.",
        isCorrect: false,
        outcome: "La manada se quedó sin agua potable durante cinco días, sufriendo deshidratación severa."
      }
    ],
    lessonSteps: [
      {
        title: "¿Qué es Dive Deep?",
        desc: "Los líderes no se conforman con las explicaciones superficiales. Investigan las métricas de origen, analizan los detalles técnicos con rigurosidad y validan de forma directa en lugar de asumir.",
        example: "Raptor realiza una auditoría de campo de todo el arroyo en lugar de conformarse con reportes de oídas."
      },
      {
        title: "Caso de Estudio y Enfoque Real",
        desc: "Correcto: Analizar las trazas de logs e investigar línea por línea el código de base de datos para ver por qué una consulta tarda 15 segundos.<br>Incorrecto: Decir 'reiniciemos el servidor y roguemos al cielo que no vuelva a fallar mañana'.",
        example: "Ir más allá del síntoma inicial para sanar la enfermedad estructural del software."
      }
    ],
    interviewQuestion: "Cuéntame sobre un problema técnico complejo en el que tuviste que investigar a fondo los detalles para encontrar la causa raíz. ¿Cómo lo resolviste?",
    en: "Dive Deep",
    es: "Profundizar",
    concept_simple: "No te quedes con las explicaciones superficiales ni con reportes de terceras personas. Cuando haya una anomalía o un problema persistente, investiga por ti mismo los datos de origen, haz preguntas de fondo y valida el problema en el terreno real.",
    en_pocas_palabras: "Busca la causa raíz de las cosas.",
    historia_dinosaurio: "La laguna principal del valle se está secando sin explicación. El consejo sugiere cavar un costoso pozo alternativo. Raptor no se queda quieto: sube la montaña, audita el cauce río arriba y descubre un pequeño montón de rocas que bloqueaba la entrada de agua subterránea. Remueve el obstáculo y la laguna recupera su nivel en minutos.",
    ejemplo_dinosaurios: {
      decision_correcta: "Subir la montaña para auditar el canal y encontrar el bloqueo de rocas real.",
      decision_incorrecta: "Cavar a ciegas un pozo costoso sin investigar primero por qué se secó el río."
    },
    aplicacion_laboral: "Si una consulta de base de datos tarda 10 segundos en cargar, no te limitas a decir 'es que el servidor está lento'. Abres el código, analizas las líneas de consulta y optimizas los índices de la tabla.",
    ejemplo_vida_diaria: "Si tu planta favorita se está secando, no solo la riegas con más agua; revisas la humedad de la tierra, miras las raíces para ver si hay hongos y confirmas si recibe la luz solar adecuada.",
    resumen_final: {
      hacer: "Investiga los detalles de fondo y sospecha cuando las cifras no cuadren de forma obvia.",
      evitar: "Tomar decisiones importantes basadas únicamente en opiniones de otros sin verificar los datos reales.",
      recordar: "Un problema bien comprendido ya está resuelto a la mitad."
    },
    definicion_formal_amazon: "Leaders operate at all levels, stay connected to the details, audit frequently, and are skeptical when metrics and anecdote differ. No task is beneath them.",
    actividad_inmediata: {
      pregunta: "Un reporte mensual dice que tu equipo perdió 50 clientes sin dar más explicaciones. ¿Qué haces?",
      opcion_a: {
        texto: "Aceptar la cifra con resignación y pensar que el mercado está difícil para todos.",
        correcta: false,
        feedback: "Aceptar explicaciones vacías sin investigar te impide corregir el rumbo."
      },
      opcion_b: {
        texto: "Seleccionar al azar 10 cuentas que se dieron de baja, revisar sus correos de quejas y llamar a 3 clientes directamente para entender el motivo real.",
        correcta: true,
        feedback: "¡Excelente! Eso es profundizar para conocer de primera mano el problema y actuar con datos reales."
      },
      opcion_c: {
        texto: "Crear un gráfico bonito con colores llamativos para ocultar la caída frente a tus superiores.",
        correcta: false,
        feedback: "Ocultar o maquillar problemas es destructivo y rompe la confianza del equipo."
      }
    }
  },
  {
    id: 12,
    enName: "Have Backbone; Disagree and Commit",
    esName: "Tener Criterio, Discrepar y Comprometerse",
    guardianName: "Kentro",
    dinoType: "backbone",
    dinoColor: "#BF533B",
    description: "Los líderes deben desafiar respetuosamente las decisiones con las que no están de acuerdo. Sin embargo, se comprometen al 100% una vez decididas.",
    narrativeMission: "El consejo de dinosaurios decide migrar hacia las llanuras cercanas al gran volcán activo. Kentro sabe que el volcán muestra señales geológicas claras de una erupción inminente. ¿Cómo actúa?",
    options: [
      {
        text: "Guardar silencio para evitar confrontar a los ancianos del consejo y mantener una falsa armonía.",
        isCorrect: false,
        outcome: "La migración avanzó y la manada se vio atrapada por lluvias de ceniza volcánica caliente."
      },
      {
        text: "Presentar pruebas firmes del peligro volcánico ante el consejo con respeto; una vez que votan seguir adelante con la migración, liderar la retaguardia con total lealtad para garantizar un trayecto seguro.",
        isCorrect: true,
        outcome: "¡Brillante! Kentro demostró criterio al discrepar con fundamentos y luego compromiso absoluto con la acción colectiva para salvar vidas."
      },
      {
        text: "Abandonar enfurecido el consejo y mudarse solo al norte, saboteando los planes de viaje de la manada.",
        isCorrect: false,
        outcome: "Dividiste a la manada en un momento de crisis y dejaste desprotegidos a tus compañeros sin tu fuerza de combate."
      }
    ],
    lessonSteps: [
      {
        title: "¿Qué es Disagree and Commit?",
        desc: "Los líderes tienen la obligación de desafiar decisiones de manera constructiva si creen que están equivocadas. No buscan agradar a todos. Sin embargo, una vez que se toma una decisión definitiva, se comprometen al 100% para que sea un éxito, dejando de lado su orgullo.",
        example: "Kentro defiende sus mediciones sísmicas, pero protege la retaguardia de la caravana con lealtad militar cuando se aprueba el viaje."
      },
      {
        title: "Caso de Estudio y Enfoque Real",
        desc: "Correcto: Argumentar con datos de rendimiento contra el uso de una API externa, pero programar su integración impecablemente una vez que el comité decide adoptarla.<br>Incorrecto: Sabotear el desarrollo de una funcionalidad en secreto para poder decir al final del proyecto: 'se los advertí'.",
        example: "Expresar tu desacuerdo con respeto y ejecutar con lealtad una vez acordado el plan."
      }
    ],
    interviewQuestion: "Háblame de una ocasión en la que estuviste en total desacuerdo con una decisión tomada por tu jefe o equipo. ¿Cómo expresaste tu punto de vista y cómo apoyaste el proyecto después?",
    en: "Have Backbone; Disagree and Commit",
    es: "Tener Criterio, Discrepar y Comprometerse",
    concept_simple: "Si crees sinceramente que una idea es mala para el proyecto, exprésalo de forma educada y aporta tus datos, aunque los demás no piensen como tú. Pero una vez que el grupo toma una decisión final, deja de lado tu orgullo y apoya el plan con toda tu energía para que sea un éxito.",
    en_pocas_palabras: "Discrepa con fundamentos, pero apoya con lealtad.",
    historia_dinosaurio: "El consejo planea migrar hacia las llanuras cercanas al volcán. Kentro advierte con respeto que hay vibraciones sísmicas alarmantes en la montaña. Aunque los ancianos deciden marchar igual por votación, Kentro no sabotea el viaje; se coloca en la retaguardia de la caravana y escolta a todos con total compromiso.",
    ejemplo_dinosaurios: {
      decision_correcta: "Argumentar el riesgo volcánico con respeto y luego proteger el viaje decidido.",
      decision_incorrecta: "Aventar la mesa, irse enojado al norte solo o sabotear las carretas para tener razón."
    },
    aplicacion_laboral: "Si crees que una herramienta de software externa fallará, lo dices en la reunión. Sin embargo, si la dirección de la empresa decide comprarla de todos modos, la integras de forma impecable en tu código sin quejarte en voz baja.",
    ejemplo_vida_diaria: "Cuando estás de acuerdo con tus amigos en ir a cenar a un sitio que no te gusta del todo, dejas de lado tu mal humor y disfrutas de la velada en vez de arruinar el ambiente a todos.",
    resumen_final: {
      hacer: "Defiende tus convicciones con datos y educación, sin buscar solo caerle bien a todos.",
      evitar: "La falsa armonía de callarte los riesgos para evitar discusiones en la oficina.",
      recordar: "Discrepar no te da el derecho de sabotear; el éxito del equipo está por encima de tu ego."
    },
    definicion_formal_amazon: "Leaders are obligated to respectfully challenge decisions when they disagree, even when doing so is uncomfortable or exhausting. Leaders have conviction and are tenacious. They do not compromise for the sake of social cohesion. Once a decision is determined, they commit wholly.",
    actividad_inmediata: {
      pregunta: "Tu equipo decide por votación lanzar una función que tú demostraste que tiene fallas de rendimiento menores. ¿Qué haces?",
      opcion_a: {
        texto: "Esforzarte al máximo para que el código corra lo más rápido posible y ayudar activamente al lanzamiento de la funcionalidad sin reproches.",
        correcta: true,
        feedback: "¡Fantástico! Eso demuestra madurez profesional y lealtad con los objetivos de la empresa."
      },
      opcion_b: {
        texto: "Cruzar los brazos y no hacer nada para poder decirles 'se los advertí' cuando empiece a ir lento.",
        correcta: false,
        feedback: "Eso es destructivo y demuestra falta de ética profesional y compañerismo."
      },
      opcion_c: {
        texto: "Enviar correos anónimos a los clientes advirtiéndoles que la función es inestable.",
        correcta: false,
        feedback: "El sabotaje es una falta gravísima que destruye la confianza de cualquier organización."
      }
    }
  },
  {
    id: 13,
    enName: "Deliver Results",
    esName: "Entregar Resultados",
    guardianName: "Carnot",
    dinoType: "deliver",
    dinoColor: "#D97746",
    description: "Los líderes se enfocan en los insumos clave de sus negocios y los entregan con la calidad adecuada a tiempo.",
    narrativeMission: "Un gran desprendimiento de tierra bloquea el desfiladero principal de la montaña. Carnot debe llevar bayas curativas sumamente urgente a la cueva de los enfermos antes de que anochezca. ¿Qué decisión toma?",
    options: [
      {
        text: "Depositar las bayas en el suelo y esperar a que los triceratops limpien el desprendimiento al día siguiente.",
        isCorrect: false,
        outcome: "Las bayas se pudrieron durante la noche y los enfermos no recibieron la medicina a tiempo."
      },
      {
        text: "Encontrar un sendero alternativo empinado sobre los riscos, duplicar su ritmo y entregar las bayas medicinales antes del anochecer.",
        isCorrect: true,
        outcome: "¡Sensacional entrega! Carnot no aceptó excusas geológicas y superó el obstáculo para cumplir su compromiso vital con los enfermos."
      },
      {
        text: "Regresar al bosque de origen y posponer la entrega de bayas medicinales indefinidamente.",
        isCorrect: false,
        outcome: "La cueva de los enfermos quedó desatendida y la salud de la colonia se deterioró notablemente."
      }
    ],
    lessonSteps: [
      {
        title: "¿Qué es Deliver Results?",
        desc: "Los líderes se enfocan en los resultados finales. Superan los imprevistos, asumen la responsabilidad y entregan las metas críticas a tiempo, con la calidad requerida, sin importar las dificultades temporales.",
        example: "Carnot busca una ruta de escalada alternativa en lugar de rendirse ante el derrumbe de rocas."
      },
      {
        title: "Caso de Estudio y Enfoque Real",
        desc: "Correcto: Cambiar de proveedor de servicios en la nube de inmediato para cumplir con el lanzamiento de la app ante un corte global de red.<br>Incorrecto: Justificar el retraso de una entrega diciendo que 'el diseñador gráfico no me envió los iconos a tiempo'.",
        example: "Enfocarse en soluciones operativas en lugar de redactar listas de excusas."
      }
    ],
    interviewQuestion: "Cuéntame sobre un proyecto donde enfrentaste obstáculos imprevistos sumamente difíciles que amenazaban la entrega. ¿Cómo lograste cumplir con el objetivo a tiempo?",
    en: "Deliver Results",
    es: "Entregar Resultados",
    concept_simple: "Concéntrate en cumplir tus metas con la calidad requerida y en la fecha acordada. En el mundo real surgen miles de obstáculos imprevistos, pero los líderes no se rinden ante las dificultades ni buscan excusas elegantes; encuentran caminos alternativos para cumplir sus promesas.",
    en_pocas_palabras: "El valor real está en los compromisos que logras cumplir.",
    historia_dinosaurio: "Un derrumbe de rocas masivo corta el paso al desfiladero de la montaña. Carnot tiene que llevar bayas medicinales sumamente urgentes a la cueva antes del anochecer. En lugar de sentarse a llorar por la mala suerte del clima, Carnot escala un sendero peligroso sobre los riscos y entrega las bayas a tiempo.",
    ejemplo_dinosaurios: {
      decision_correcta: "Cruzar por los riscos de la montaña para entregar la medicina ese mismo día.",
      decision_incorrecta: "Tirar la fruta al suelo, regresar a dormir y decir que el clima tenía la culpa."
    },
    aplicacion_laboral: "Si el servidor donde ibas a desplegar tu aplicación falla el día de entrega, buscas un servidor de respaldo alternativo rápido y completas la entrega en lugar de culpar al departamento de sistemas.",
    ejemplo_vida_diaria: "Si vas a llegar tarde a una reunión de cumpleaños por el tráfico, sales antes, tomas una ruta alternativa más larga o viajas en metro para asegurarte de estar ahí cuando corten el pastel.",
    resumen_final: {
      hacer: "Supera los obstáculos y enfócate en cumplir los objetivos esenciales.",
      evitar: "Dar explicaciones elegantes de por qué no lograste terminar tu tarea a tiempo.",
      recordar: "Tus clientes y tu equipo valoran tus entregas concretas, no tus listas de excusas."
    },
    definicion_formal_amazon: "Leaders focus on the key inputs for their business and deliver them with the right quality and in a timely fashion. Despite setbacks, they rise to the occasion and never settle.",
    actividad_inmediata: {
      pregunta: "Un proveedor externo se retrasa un día entero con un material crítico para tu entrega. ¿Cómo reaccionas?",
      opcion_a: {
        texto: "Buscar un proveedor local de emergencia, aunque cueste un poco más de esfuerzo coordinarlo, para salvar la fecha comprometida con tu cliente.",
        correcta: true,
        feedback: "¡Excelente! Asumes la responsabilidad final del resultado en lugar de tercerizar las excusas."
      },
      opcion_b: {
        texto: "Escribir un correo muy molesto a tu cliente explicándole detalladamente que la culpa es de tu proveedor.",
        correcta: false,
        feedback: "Al cliente no le interesan tus problemas operativos, sino si tiene su producto o no."
      },
      opcion_c: {
        texto: "Irte a casa más temprano y esperar a ver si el material llega milagrosamente al día siguiente.",
        correcta: false,
        feedback: "La pasividad ante los imprevistos destruye la confianza y la viabilidad de cualquier proyecto."
      }
    }
  },
  {
    id: 14,
    enName: "Strive to be Earth’s Best Employer",
    esName: "Esforzarse por Ser el Mejor Empleador de la Tierra",
    guardianName: "Maias",
    dinoType: "employer",
    dinoColor: "#F6B2B2",
    description: "Los líderes trabajan diariamente para crear un entorno de trabajo más seguro, inclusivo, productivo y justo.",
    narrativeMission: "Los vigías nocturnos encargados de proteger los nidos de huevos de la isla están sumamente fatigados debido a turnos mal organizados y desbalanceados. ¿Qué decide Maias?",
    options: [
      {
        text: "Exigirles mayor esfuerzo físico e imponerles castigos si se quedan dormidos durante el servicio nocturno.",
        isCorrect: false,
        outcome: "El ambiente laboral se volvió hostil, varios vigías renunciaron y los nidos quedaron desprotegidos."
      },
      {
        text: "Diseñar un cronograma de turnos rotativos justos con relevos constantes, habilitando nidos de descanso confortables y agua fresca.",
        isCorrect: true,
        outcome: "¡Excelente! Unos vigías descansados, respetados y valorados protegen los nidos de forma mucho más efectiva y con alegría."
      },
      {
        text: "Eliminar las guardias nocturnas por completo para que todos duerman sin importar la seguridad externa.",
        isCorrect: false,
        outcome: "Los depredadores nocturnos aprovecharon la falta de guardia para robar varios huevos valiosos de la colonia."
      }
    ],
    lessonSteps: [
      {
        title: "¿Qué es Strive to be Earth's Best Employer?",
        desc: "Crear un entorno de trabajo seguro, inclusivo, productivo y respetuoso. Asegurar que las personas crezcan, se sientan escuchadas, valoradas y mantengan un equilibrio sano entre vida y trabajo.",
        example: "Maias optimiza los turnos de guardia porque sabe que la salud de los colaboradores es la base de la seguridad colectiva."
      },
      {
        title: "Caso de Estudio y Enfoque Real",
        desc: "Correcto: Establecer políticas claras de desconexión digital e incentivos para el crecimiento técnico y profesional de tu equipo de desarrollo.<br>Incorrecto: Obligar a los desarrolladores a hacer horas extras no remuneradas durante meses bajo amenaza implícita de despido.",
        example: "El éxito de un líder se mide en la sonrisa y prosperidad de las personas que lidera."
      }
    ],
    interviewQuestion: "Describe una situación en la que tuviste que intervenir para mejorar las condiciones de trabajo, la motivación o el bienestar de tu equipo. ¿Qué impacto tuvo?",
    en: "Strive to be Earth’s Best Employer",
    es: "Esforzarse por Ser el Mejor Empleador de la Tierra",
    concept_simple: "Trata a tus compañeros y colaboradores con el mayor de los respetos. Ayuda a crear un entorno laboral seguro, inclusivo, donde cada persona pueda crecer profesionalmente, sentirse motivada y equilibrar sanamente su vida con su jornada de trabajo.",
    en_pocas_palabras: "Las personas felices y respetadas construyen grandes proyectos.",
    historia_dinosaurio: "Los vigías nocturnos de la isla están sumamente agotados debido a turnos nocturnos desorganizados. Maias, en lugar de gritarles para que no se queden dormidos, diseña un cronograma de turnos rotativos justos con relevos constantes, instalando nidos de descanso suaves y agua de coco para mantenerlos alerta.",
    ejemplo_dinosaurios: {
      decision_correcta: "Implementar un plan de descansos y turnos equilibrados para los centinelas.",
      decision_incorrecta: "Amenazar con desterrar o multar al vigía que se duerma de cansancio tras 15 horas de turno."
    },
    aplicacion_laboral: "Crear pautas claras de desconexión los fines de semana para que los programadores de tu equipo no reciban mensajes de trabajo un domingo por la noche.",
    ejemplo_vida_diaria: "Cuando contratas a alguien para pintar o remodelar tu casa, le ofreces un trato amable, le das agua fresca para el calor y le pagas puntualmente el precio justo acordado.",
    resumen_final: {
      hacer: "Fomenta la seguridad física y psicológica de las personas con las que trabajas.",
      evitar: "Exprimir el esfuerzo de tus compañeros sin preocuparte si están estresados o exhaustos.",
      recordar: "No puedes construir una gran empresa sobre los hombros de un equipo cansado y desmotivado."
    },
    definicion_formal_amazon: "Leaders work every day to create a safer, more productive, higher performing, more diverse, and more just work environment. They lead with empathy, have fun at work, and make it easy for others to have fun.",
    actividad_inmediata: {
      pregunta: "Ves que un compañero de tu oficina está sufriendo de altos niveles de estrés por un proyecto pesado. ¿Cómo actúas?",
      opcion_a: {
        texto: "Invitarlo a tomar un café, escuchar su situación, ayudarlo a priorizar sus pendientes y proponer a la jefatura una redistribución de tareas para aliviar la carga.",
        correcta: true,
        feedback: "¡Excelente! Eso demuestra empatía activa, construyendo un ambiente de trabajo saludable y colaborativo."
      },
      opcion_b: {
        texto: "Ignorarlo y decirle que si no resiste la presión tal vez debería buscar otro empleo.",
        correcta: false,
        feedback: "Esa actitud hostil desgasta el clima laboral y destruye el espíritu de equipo."
      },
      opcion_c: {
        texto: "Hacer chistes pesados sobre su fatiga para tratar de 'animar' la situación.",
        correcta: false,
        feedback: "Burlarse del estrés ajeno es una falta de respeto que solo incrementa el malestar."
      }
    }
  },
  {
    id: 15,
    enName: "Success and Scale Bring Broad Responsibility",
    esName: "El Éxito y la Escala Traen Gran Responsabilidad",
    guardianName: "Titan",
    dinoType: "broad",
    dinoColor: "#5D9C97",
    description: "El tamaño y el éxito exigen una gran conciencia social. Debemos dejar el mundo de la isla mejor de lo que lo encontramos.",
    narrativeMission: "Titan es un titanosaurio colosal de gran tamaño. Al caminar por los senderos boscosos para alimentarse de las copas de los árboles, sus enormes pisadas suelen aplastar involuntariamente los pequeños nidos de los mamíferos menores del suelo. ¿Qué decide hacer?",
    options: [
      {
        text: "Seguir transitando por donde sea, argumentando que al ser el dinosaurio más grande, tiene el derecho natural de paso.",
        isCorrect: false,
        outcome: "La biodiversidad del suelo se redujo drásticamente y la manada menor abandonó la bioma por miedo."
      },
      {
        text: "Planificar rutas exclusivas sobre lechos de roca firme y llanuras abiertas deshabitadas, evitando pisar el sotobosque delicado de la isla.",
        isCorrect: true,
        outcome: "¡Soberbio y responsable! Titan usó su gran escala con cuidado ético, demostrando que el éxito comercial o de tamaño requiere proteger a los más pequeños del ecosistema."
      },
      {
        text: "Permanecer inmóvil en el mismo lugar toda su vida para no dañar absolutamente nada.",
        isCorrect: false,
        outcome: "Titan enfermó por falta de movilidad y alimentación variada, dejando un gran vacío en la defensa pesada de la isla."
      }
    ],
    lessonSteps: [
      {
        title: "¿Qué es Success and Scale Bring Broad Responsibility?",
        desc: "Las organizaciones exitosas e influyentes deben actuar con extrema conciencia de su impacto en las comunidades locales, los clientes más pequeños y el medio ambiente global.",
        example: "Titan cuida cada paso de sus colosales patas para convivir en perfecta armonía con el micro-ecosistema del bosque."
      },
      {
        title: "Caso de Estudio y Enfoque Real",
        desc: "Correcto: Implementar medidas activas para reducir el gasto energético de tus servidores y apoyar causas de alfabetización digital local.<br>Incorrecto: Utilizar tu posición de dominio en el mercado para asfixiar o copiar a pequeños competidores independientes de forma agresiva.",
        example: "El liderazgo ético reconoce que cada logro comercial amplía la responsabilidad social de la organización."
      }
    ],
    interviewQuestion: "Cuéntame sobre una decisión que tomaste donde evaluaste no solo el impacto comercial directo, sino también el impacto ético o social en tu comunidad o clientes minoritarios.",
    en: "Success and Scale Bring Broad Responsibility",
    es: "El Éxito y la Escala Traen Gran Responsabilidad",
    concept_simple: "Cuanto más grande y exitoso sea tu proyecto o negocio, mayor debe ser tu compromiso social y ecológico. El éxito no te da derecho a pasar por encima de los pequeños; al contrario, te obliga a usar tu poder para dejar el mundo mejor de como lo encontraste.",
    en_pocas_palabras: "Tu escala define el impacto que dejas en el mundo.",
    historia_dinosaurio: "Titan es el dinosaurio más grande de la isla. Con cada colosal paso que da por el bosque para alcanzar las hojas altas, destruye accidentalmente las madrigueras de los mamíferos pequeños. Titan asume su responsabilidad de escala: planifica sus pasos, camina únicamente sobre roca sólida y evita transitar por el sotobosque delicado.",
    ejemplo_dinosaurios: {
      decision_correcta: "Modificar su ruta de caminata para no aplastar a los animales pequeños.",
      decision_incorrecta: "Decir que por ser el más grande tiene derecho de paso libre absoluto y aplastar lo que sea."
    },
    aplicacion_laboral: "Si tu empresa de comercio electrónico crece y entrega millones de paquetes al día, inviertes activamente en flotas de reparto eléctricas y empaques compostables para reducir tu huella ecológica.",
    ejemplo_vida_diaria: "Si tu canal de redes sociales crece y tienes miles de seguidores jóvenes, cuidas mucho tu lenguaje y tus mensajes para no fomentar conductas tóxicas o desinformativas.",
    resumen_final: {
      hacer: "Sé extremadamente consciente del impacto secundario de tus decisiones de negocio.",
      evitar: "Aprovechar tu posición dominante en el mercado para dañar a competidores más pequeños de forma injusta.",
      recordar: "El fin nunca justifica los medios; el verdadero éxito es sustentable, ético y respetuoso."
    },
    definicion_formal_amazon: "Our local communities, planet, and future generations need us to be better every day. We must begin every day with a determination to make better, do better, and be better for our customers, our employees, our partners, and the world at large.",
    actividad_inmediata: {
      pregunta: "Tu marca de ropa se vuelve sumamente exitosa y empaca millones de pedidos al mes. ¿Qué medida tomas?",
      opcion_a: {
        texto: "Cambiar los empaques por bolsas biodegradables certificadas y reforestar un bosque local por cada mil ventas realizadas.",
        correcta: true,
        feedback: "¡Excelente! Utilizas el éxito y la escala para financiar un impacto ecológico positivo y concreto."
      },
      opcion_b: {
        texto: "Seguir usando plástico barato no reciclable para ahorrar dinero y aumentar tu ganancia personal.",
        correcta: false,
        feedback: "Eso es ignorar el impacto ambiental de tu escala, dejando una enorme huella de contaminación."
      },
      opcion_c: {
        texto: "Pagar un anuncio televisivo millonario presumiendo que eres verde sin cambiar tus procesos reales.",
        correcta: false,
        feedback: "El lavado de cara verde (greenwashing) es engañoso y destruye tu reputación ética."
      }
    }
  }
];
