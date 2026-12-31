export type ArticleSection = {
  heading: string;
  paragraphs: string[];
  equation?: { expression: string; explanation: string };
  takeaway?: string;
};

export type EducationArticle = {
  slug: string;
  title: string;
  category: string;
  difficulty: "Inicial" | "Intermedio" | "Avanzado";
  minutes: number;
  image: string;
  alt: string;
  dek: string;
  intro: string;
  sections: ArticleSection[];
  activity: string;
  conclusion: string;
  references: { label: string; url: string }[];
};

export const EDUCATION_ARTICLES: EducationArticle[] = [
  {
    slug: "aerospace-engineering",
    title: "Introducción a la ingeniería aeroespacial",
    category: "Vuelo y naves espaciales",
    difficulty: "Inicial",
    minutes: 8,
    image: withBaseUrl("/assets/nasa/education/aerospace-wind-tunnel.webp"),
    alt: "Una maqueta a escala de un ala de avión preparada para una prueba en túnel de viento en el Centro de Investigación Langley de la NASA",
    dek: "Los ingenieros aeroespaciales convierten los entornos exigentes en requisitos de diseño y, a continuación, construyen vehículos que puedan volar en ellos.",
    intro: "La ingeniería aeroespacial consiste en hacer que los vehículos funcionen de forma segura y predecible en el aire y en el espacio. Se basa en la física, las matemáticas, los materiales, el «software» y la fabricación. El trabajo no consiste simplemente en hacer que algo vuele: consiste en decidir qué debe hacer el vehículo, qué puede salir mal y cómo demostrarán las pruebas que el diseño está listo.",
    sections: [
      { heading: "Dos entornos, una disciplina", paragraphs: ["La ingeniería aeronáutica se ocupa del vuelo dentro de una atmósfera; la ingeniería astronáutica se ocupa de los vehículos en el espacio. Ambas utilizan estructuras, propulsión, control, diseño térmico e ingeniería de sistemas. Sus entornos son diferentes: el aire puede proporcionar sustentación y resistencia, mientras que las naves espaciales deben hacer frente al vacío, la radiación, las oscilaciones de temperatura y el movimiento orbital.", "Un equipo de exploración se enfrenta a un problema relacionado con los sistemas. Su vehículo debe transportar personas y equipos, sortear el terreno, mantener su estructura lo suficientemente rígida y seguir siendo funcional. Un cambio en un subsistema puede afectar a la masa, la potencia, el coste y la seguridad en otros aspectos."] },
      { heading: "Fuerzas y vuelo", paragraphs: ["En un avión convencional en vuelo estable y nivelado, la sustentación equilibra el peso y el empuje equilibra la resistencia. Se trata de relaciones contables útiles, no de una explicación completa de la sustentación. El flujo de aire, la distribución de la presión, la geometría del ala y el ángulo de ataque contribuyen todos ellos, y el flujo real puede ser complejo.", "Los ingenieros estudian esas interacciones mediante análisis, mediciones en túneles de viento y pruebas de vuelo. Una prueba resulta más útil cuando su objetivo es específico: por ejemplo, si un cambio en la forma del ala altera la sustentación o la resistencia a una velocidad y un ángulo determinados.",], equation: { expression: "L ≈ W   y   T ≈ D", explanation: "Para un vuelo estable y nivelado: la sustentación L equilibra aproximadamente el peso W, mientras que el empuje T equilibra aproximadamente la resistencia D." } },
      { heading: "Diseño con limitaciones", paragraphs: ["Cada diseño es un compromiso. Una estructura más resistente puede pesar más; un aislamiento térmico adicional puede proteger el equipo, pero ocupa más espacio; una batería más grande puede prolongar el funcionamiento, pero aumenta la masa. Los ingenieros de sistemas supervisan los requisitos y las interfaces para que una mejora local no acabe por estropear todo el vehículo sin que nadie se dé cuenta.", "Un flujo de trabajo práctico pasa de las necesidades de la misión a los requisitos, los conceptos, el análisis, los prototipos y la verificación. Las pruebas comparan el comportamiento medido con un requisito y registran las condiciones, la instrumentación y la incertidumbre."] },
      { heading: "Pruébalo: monta un planeador de papel", paragraphs: ["Elige una variable, como la envergadura de las alas. Mantén el papel, los pliegues, la altura de lanzamiento y el método de lanzamiento lo más uniformes posible. Haz varias pruebas de vuelo, mide la distancia y compara la dispersión, así como la media. A continuación, explica lo que tu prueba no puede decirte, como el comportamiento del planeador en una ráfaga de viento."] },
    ],
    activity: "Diseña una prueba de planeadores justa: define una pregunta, cambia una variable, registra al menos cinco intentos e informa de una limitación.",
    conclusion: "El diseño aeroespacial es un diálogo riguroso entre la misión, la física y las evidencias. El mejor diseño es aquel cuyo comportamiento se entiende lo suficientemente bien para la función prevista.",
    references: [{ label: "NASA — What Is Aerodynamics?", url: "https://www.nasa.gov/learning-resources/for-kids-and-students/what-is-aerodynamics-grades-k-4/" }, { label: "NASA — Flight Testing Newton’s Laws", url: "https://www.nasa.gov/stem-content/flight-testing-newtons-laws/" }, { label: "NASA — Engineer career spotlight", url: "https://www.nasa.gov/learning-resources/career-spotlight-engineer-for-students/" }],
  },
  {
    slug: "planetary-rovers",
    title: "Cómo funcionan los vehículos exploradores planetarios",
    category: "Ciencia planetaria",
    difficulty: "Inicial",
    minutes: 9,
    image: withBaseUrl("/assets/nasa/education/planetary-rover-test-yard.webp"),
    alt: "Un gemelo de ingeniería del róver Perseverance circulando por el Mars Yard del JPL",
    dek: "Un astromóvil es un laboratorio científico móvil cuya mecánica, energía, autonomía e instrumentos deben funcionar como un único sistema.",
    intro: "Un astromóvil planetario amplía la observación humana a lugares que son difíciles o imposibles de explorar directamente. Debe desplazarse por terrenos inciertos, recopilar mediciones útiles, proteger el delicado «hardware» y comunicar los hallazgos a través de enormes distancias. Comprender un rover significa analizar el sistema completo de la misión, no solo sus ruedas.",
    sections: [
      { heading: "El rover como sistema", paragraphs: ["Un rover suele combinar un chasis estructural, componentes de movilidad, ordenadores a bordo, cámaras e instrumentos científicos, generación y almacenamiento de energía, control térmico, antenas y software. El diseño está determinado por las cuestiones científicas y el entorno de aterrizaje. El Perseverance, por ejemplo, lleva instrumentos y un sistema de muestreo seleccionados para su misión en Marte; otro rover puede tener herramientas muy diferentes.", "Las cámaras ayudan a los operadores a inspeccionar el terreno y planificar las rutas. Los sensores de ingeniería controlan el estado del vehículo. Los instrumentos científicos miden las propiedades de las rocas, el suelo o la atmósfera. Estos flujos de datos tienen diferentes finalidades, por lo que los equipos deben preservar el contexto y la calibración al interpretarlos."] },
      { heading: "Por qué conducir es un acto deliberado", paragraphs: ["La Tierra y Marte están separados por una distancia variable, por lo que las señales de radio tardan un tiempo en llegar. Un rover no se puede conducir como un coche teledirigido en tiempo real. Los equipos examinan las imágenes, planifican una secuencia de comandos, la envían y, a continuación, revisan el progreso del rover y los nuevos datos. La autonomía a bordo puede ayudar a evaluar los peligros o a ejecutar una acción limitada, pero funciona dentro de las normas de la misión y de las capacidades verificadas.", "Los diseños de movilidad, como las suspensiones de tipo «rocker-bogie», distribuyen el contacto de las ruedas sobre terrenos irregulares. La geometría y el control ayudan a mantener las ruedas en contacto, pero ninguna suspensión hace que todas las pendientes o terrenos sean seguros. La arena suelta, las rocas afiladas, las pendientes transversales pronunciadas y los huecos ocultos siguen siendo peligros desde el punto de vista de la ingeniería."] },
      { heading: "Alimentación, temperatura y comunicación", paragraphs: ["Los rovers necesitan energía para desplazarse, para los instrumentos, para la informática, para los calentadores y para las comunicaciones por radio. Las misiones utilizan diferentes enfoques energéticos. El Perseverance utiliza un MMRTG; otros rovers de Marte han utilizado paneles solares. El sistema de alimentación y el sistema térmico están relacionados, ya que el equipo debe mantenerse dentro de los rangos de temperatura permitidos.", "Los datos de los «rovers» suelen transmitirse a través de orbitadores antes de llegar a la Tierra. Por lo tanto, la misión equilibra el volumen de datos, las ventanas de comunicación, el almacenamiento a bordo y el valor de cada observación."] },
      { heading: "Pruébalo: planifica una ruta segura", paragraphs: ["Dibuje un campo plano con una pendiente, una zona suelta y una roca. Marque qué vistas o mediciones necesitaría antes de conducir. Dibuje una ruta e indique una condición de parada. Explique qué nueva observación le haría cambiar el plan."] },
    ],
    activity: "Crea un mapa del terreno a partir de un recorrido de un astromóvil sobre una mesa. Identifica los peligros, las zonas seguras, las observaciones de los sensores y una regla que detendría el rover.",
    conclusion: "Los rovers tienen éxito gracias a una ingeniería coordinada y a unas operaciones cuidadosas. El movimiento es solo una parte de la exploración; la ciencia útil depende de llegar a un lugar de forma segura y de comprender los datos recopilados allí.",
    references: [{ label: "NASA Science — Rover Basics", url: "https://science.nasa.gov/planetary-science/programs/mars-exploration/rover-basics/" }, { label: "NASA Science — Perseverance rover components", url: "https://science.nasa.gov/mission/mars-2020-perseverance/rover-components/" }, { label: "JPL — How to Drive a Mars Rover", url: "https://www.jpl.nasa.gov/podcasts/on-a-mission-season-1/season-4-mars-rovers/episode-8-how-to-drive-a-mars-rover/" }],
  },
  {
    slug: "mechanical-engineering",
    title: "Principios de ingeniería mecánica",
    category: "Sistemas mecánicos",
    difficulty: "Intermedio",
    minutes: 8,
    image: withBaseUrl("/assets/nasa/education/viper-mobility-platform.webp"),
    alt: "Una plataforma de prueba de movilidad de un astromóvil planetario que se está evaluando en un terreno lunar simulado",
    dek: "Los mecanismos, las estructuras y la transferencia de energía determinan cómo se mueven las máquinas, cómo transportan cargas y cómo resisten un uso repetido.",
    intro: "La ingeniería mecánica aplica los principios de la mecánica, los materiales y la energía a los sistemas físicos. En un rover, da forma al chasis, a la geometría de las ruedas, a la dirección, a la suspensión, a los rodamientos y a las articulaciones. Un buen diseño debe funcionar en las condiciones reales de uso, no solo parecer convincente en un plano.",
    sections: [
      { heading: "Empezar con un diagrama de cuerpo libre", paragraphs: ["Un diagrama de cuerpo libre aísla un objeto y muestra las fuerzas externas que actúan sobre él. En el caso de un rover estacionario sobre un terreno llano, el peso actúa hacia abajo y la fuerza normal del suelo actúa hacia arriba. En una pendiente, el peso se puede descomponer en componentes paralelas y perpendiculares a la pendiente. La componente paralela tiende a tirar del vehículo cuesta abajo.", "Este modelo sencillo ayuda a identificar a qué debe resistir un diseño. El análisis real del rover añade el contacto desigual, el par de las ruedas, los cambios en la geometría, la flexibilidad de los materiales y la incertidumbre del terreno."] , equation: { expression: "ΣF = m a", explanation: "La suma vectorial de las fuerzas externas es igual a la masa multiplicada por la aceleración. Un diagrama de cuerpo libre ayuda a identificar las fuerzas antes de resolver el problema." } },
      { heading: "Palancas, marchas y par", paragraphs: ["Un tren de engranajes cambia velocidad por par. Si no se tienen en cuenta las pérdidas, una relación de reducción puede multiplicar el par de salida al tiempo que reduce la velocidad de salida. El motor debe seguir suministrando suficiente potencia, y los engranajes reales pierden parte de la energía por fricción, deformación y calor.", "El par depende de la fuerza y de su distancia perpendicular a un eje. Un brazo de palanca más largo puede proporcionar un mayor efecto de giro para la misma fuerza, pero también modifica las cargas de embalaje y estructurales."] , equation: { expression: "τ = r × F", explanation: "El par τ es el producto vectorial del vector de posición r y la fuerza F; su magnitud es rF sin θ." } },
      { heading: "Estructuras y fallos", paragraphs: ["Un chasis soporta tensión, compresión, flexión, torsión y vibraciones. Los ingenieros analizan las trayectorias de carga: dónde entra una fuerza, cómo se transmite por la estructura y dónde sale. Las esquinas agudas y los orificios pueden concentrar esfuerzos; por eso, la geometría y las uniones importan tanto como el material.", "El factor de seguridad compara la capacidad con la carga prevista, pero no sustituye a los casos de carga realistas ni a las pruebas. La fatiga puede causar daños bajo cargas repetidas inferiores a la carga de rotura única."] },
      { heading: "Pruébalo: compara el diámetro de las ruedas", paragraphs: ["Construye un carrito pequeño con ruedas intercambiables. Mantén lo más constantes posible la masa total y la superficie. Mide cuánta fuerza hace falta para superar el mismo obstáculo bajo. Repite las pruebas y observa si el tamaño de las ruedas cambió la altura libre, la tracción o la dirección."] },
    ],
    activity: "Dibuja el diagrama de cuerpo libre de un carrito en una rampa. Etiqueta las fuerzas y predice qué cambia al aumentar la inclinación.",
    conclusion: "El diseño mecánico relaciona fuerzas, geometría, materiales y movimiento. Las ecuaciones acotan las posibilidades; las pruebas cuidadosas revelan cómo se comporta el mecanismo completo.",
    references: [{ label: "NASA Science — Perseverance rover components", url: "https://science.nasa.gov/mission/mars-2020-perseverance/rover-components/" }, { label: "NASA — Engineering design process", url: "https://www.nasa.gov/stem-content/stemonstrations-engineering-design-process/" }],
  },
  {
    slug: "robotics-autonomy",
    title: "Robótica y sistemas autónomos",
    category: "Robótica y software",
    difficulty: "Intermedio",
    minutes: 10,
    image: withBaseUrl("/assets/nasa/education/cadre-autonomy-test.webp"),
    alt: "Un rover de desarrollo CADRE realiza una prueba de conducción autónoma en el Mars Yard del JPL",
    dek: "Los robots perciben, estiman, planifican y actúan. La autonomía permite realizar algunos de esos pasos sin dirección humana continua y dentro de límites definidos.",
    intro: "Un robot es un sistema físico capaz de percibir su entorno y actuar sobre él. Un sistema autónomo utiliza la computación a bordo para tomar o ejecutar decisiones dentro de objetivos y límites definidos. La autonomía no implica inteligencia ilimitada: permite que ciertas tareas continúen cuando la intervención humana se retrasa, no está disponible o resulta poco práctica.",
    sections: [
      { heading: "El ciclo percibir–estimar–planificar–actuar", paragraphs: ["Los sensores generan mediciones: una cámara proporciona imágenes, un codificador estima la rotación de una rueda y un sensor inercial registra cambios de movimiento. Un estimador de estado combina mediciones para calcular la posición o el movimiento del robot. Un planificador elige una ruta o acción; un controlador convierte ese plan en órdenes para los motores.", "Cada etapa tiene incertidumbre. Una cámara puede confundirse con las sombras; la rotación de una rueda puede no equivaler a la distancia recorrida si patina. Un robot robusto comprueba si las observaciones concuerdan y responde de forma segura cuando la confianza es baja."] },
      { heading: "La retroalimentación permite controlar", paragraphs: ["El control en lazo abierto envía una orden sin comprobar el resultado. El control en lazo cerrado mide el resultado y ajusta la orden. Un termostato es un ejemplo conocido de sistema con retroalimentación: compara la temperatura medida con un valor objetivo y regula la calefacción.", "En robots móviles, la retroalimentación ayuda a compensar perturbaciones y modelos imperfectos. Sin embargo, un controlador está limitado por la calidad de sus sensores, los actuadores y las suposiciones del modelo."] , equation: { expression: "e(t) = r(t) − y(t)", explanation: "El error de control e es la diferencia entre la referencia r y la salida medida y. El controlador usa ese error para elegir una acción." } },
      { heading: "Robots distribuidos", paragraphs: ["Un equipo de varios robots puede cubrir más terreno o recopilar mediciones en distintos lugares. Para coordinarse, cada robot debe conocer lo suficiente sobre los objetivos compartidos, su posición local y el estado de las comunicaciones. Como la comunicación puede interrumpirse, los planes deben contemplar qué hacer cuando se pierde el enlace.", "El proyecto CADRE de la NASA desarrolla robots pequeños para demostrar la exploración autónoma cooperativa. La misión ilustra un principio importante: la autonomía debe diseñarse para una tarea, un entorno y unos límites de seguridad concretos."] },
      { heading: "Pruébalo: construye un controlador de papel", paragraphs: ["Dibuja una cuadrícula pequeña y elige un objetivo. Escribe una regla como esta: avanza si la siguiente casilla está libre; de lo contrario, gira y vuelve a comprobar. Pruébala en varios mapas. Anota qué casos no resuelve y añade una regla explícita, en lugar de decir simplemente que el robot debería «ser más inteligente»."] },
    ],
    activity: "Crea una tabla de decisiones para un rover que encuentra terreno despejado, un obstáculo detectado, datos inciertos de los sensores o una pérdida de comunicación.",
    conclusion: "La autonomía útil combina percepción, modelos, planificación, control y comprobaciones de seguridad. Un robot se evalúa por la fiabilidad con que maneja las condiciones previstas y por la seguridad con que responde a las imprevistas.",
    references: [{ label: "NASA — Autonomous Systems & Robotics", url: "https://www.nasa.gov/intelligent-systems-division/autonomous-systems-and-robotics/" }, { label: "NASA — CADRE", url: "https://www.nasa.gov/cooperative-autonomous-distributed-robotic-exploration-cadre/" }],
  },
  {
    slug: "materials-structures",
    title: "Ciencia de materiales e ingeniería estructural",
    category: "Materiales y estructuras",
    difficulty: "Intermedio",
    minutes: 9,
    image: withBaseUrl("/assets/nasa/education/cad-3d-coronagraph-system.webp"),
    alt: "Ingenieros ensamblan un instrumento espacial junto a su modelo digital en el JPL",
    dek: "Elegir un material implica equilibrar resistencia, rigidez, masa, temperatura, radiación, fabricación y modos de fallo.",
    intro: "El nombre de un material no basta para saber si es adecuado. Su composición, procesamiento, forma, uniones, temperatura e historial de cargas influyen en su rendimiento. La ciencia de materiales explica su estructura y propiedades; la ingeniería estructural aplica ese conocimiento para soportar cargas con deformación y riesgo aceptables.",
    sections: [
      { heading: "Resistencia no es rigidez", paragraphs: ["La resistencia describe cuánta tensión soporta un material antes de deformarse permanentemente o romperse. La rigidez describe su oposición a la deformación elástica y se relaciona con el módulo de elasticidad. Un material resistente todavía puede flexionarse demasiado para un instrumento óptico, mientras que una estructura rígida puede ser pesada o frágil.", "La densidad importa porque los sistemas de lanzamiento y movilidad tienen límites de masa. Los ingenieros comparan propiedades en contexto e incluyen el método de fabricación, las uniones, la inspección y la posibilidad de reparación."] , equation: { expression: "σ = F / A", explanation: "En una carga axial sencilla, la tensión normal media σ equivale a la fuerza F dividida entre el área de la sección transversal A. Cerca de orificios, uniones o cambios bruscos de forma, la tensión local puede ser mayor." } },
      { heading: "El entorno cambia la respuesta", paragraphs: ["Los equipos espaciales pueden exponerse al vacío, la radiación, grandes cambios de temperatura, vibraciones durante el lanzamiento y largos periodos sin acceso físico. La expansión térmica puede alterar la alineación. Los ciclos repetidos pueden contribuir a la fatiga y la liberación de gases puede contaminar superficies sensibles. Por eso se prueban materiales y ensamblajes en condiciones representativas de la misión.", "Las ruedas del rover son un buen ejemplo de diseño de materiales a nivel de sistema. La NASA describe las ruedas de Perseverance como piezas de aluminio con radios curvos de titanio. Deben equilibrar masa, tracción y durabilidad en terreno irregular; el material es solo una parte del diseño."] },
      { heading: "De la probeta a la estructura", paragraphs: ["Una prueba de probeta puede medir una propiedad del material en condiciones controladas, pero por sí sola no demuestra que un ensamblaje completo sea seguro. La estructura también incluye uniones, tolerancias, variaciones de fabricación y trayectorias de carga. Los ingenieros combinan el análisis con pruebas de componentes, subsistemas y sistemas.", "El análisis por elementos finitos ayuda a estimar tensión y deformación, pero sus resultados dependen de la calidad de la malla, las condiciones de contorno, los modelos de materiales y las suposiciones. Una simulación es evidencia que debe comprobarse, no un sustituto de la validación."] },
      { heading: "Pruébalo: compara la rigidez de vigas", paragraphs: ["Usa tiras idénticas de papel o cartulina. Compara formas planas, dobladas y corrugadas con la misma carga pequeña y separación entre apoyos. Registra la deformación. Mantén fijo el material y la longitud para que la geometría sea la variable principal. No interpretes esta actividad como una certificación de resistencia del material."] },
    ],
    activity: "Prueba tres secciones de viga con el mismo material y longitud. Mide la deformación bajo una carga idéntica y explica las limitaciones de la prueba.",
    conclusion: "Los materiales y las estructuras son inseparables. Los ingenieros eligen materiales según propiedades medidas, les dan forma para crear trayectorias de carga útiles y verifican el ensamblaje en condiciones pertinentes.",
    references: [{ label: "NASA Science — Perseverance rover components", url: "https://science.nasa.gov/mission/mars-2020-perseverance/rover-components/" }, { label: "NASA — Engineering design process", url: "https://www.nasa.gov/stem-content/stemonstrations-engineering-design-process/" }],
  },
  {
    slug: "motion-traction",
    title: "Física del movimiento y la tracción",
    category: "Física y movimiento",
    difficulty: "Inicial",
    minutes: 7,
    image: withBaseUrl("/assets/nasa/shared/herc-students-rover.webp"),
    alt: "Un rover estudiantil de propulsión humana avanza sobre grava en el circuito HERC",
    dek: "Un rover avanza cuando sus ruedas generan fuerzas útiles contra el suelo sin desperdiciar energía en deslizamientos, deformaciones o vibraciones.",
    intro: "La tracción es la interacción que permite a una rueda empujar contra el suelo y mover un vehículo. La rueda no se limita a «agarrarse» a la superficie: las fuerzas de contacto, la carga, la geometría y las propiedades de los materiales determinan si rueda, patina o se hunde. En un circuito para rovers, estos efectos se aprecian en cada tramo suelto y obstáculo.",
    sections: [
      { heading: "El movimiento depende de la fuerza neta", paragraphs: ["La segunda ley de Newton relaciona la fuerza neta de un sistema con su aceleración. Si la fuerza de avance supera las fuerzas opuestas, el rover acelera; si se equilibran, mantiene la velocidad; si vence la resistencia, se frena. Entre las resistencias están la rodadura, la pendiente, las pérdidas en rodamientos y el arrastre del aire.", "A velocidad constante sobre terreno llano, la fuerza de avance equilibra la fuerza total opuesta. En una pendiente, también hay que vencer la componente del peso del rover que actúa cuesta abajo."] , equation: { expression: "ΣF = m a", explanation: "La fuerza neta ΣF equivale a la masa m multiplicada por la aceleración a. Es una relación vectorial: la dirección importa." } },
      { heading: "Fricción y deslizamiento", paragraphs: ["La fricción estática actúa cuando las superficies no se deslizan entre sí en el punto de contacto. Puede transmitir una fuerza de avance hasta un límite que depende de la fuerza normal y de las condiciones de contacto. Si una rueda gira más rápido de lo que avanza el vehículo, parte de la energía produce deslizamiento y calor en vez de desplazamiento.", "Un modelo sencillo de fricción ayuda a razonar, pero el suelo irregular no es un bloque uniforme. El material granular puede cortarse, compactarse y desplazarse alrededor de una rueda; por eso, la tracción medida depende mucho del suelo y de la geometría de la rueda."] , equation: { expression: "|Fₜ| ≤ μₛ N", explanation: "En un modelo sencillo de fricción seca, la fuerza tangencial Fₜ está limitada por el coeficiente μₛ multiplicado por la fuerza normal N. El comportamiento real de una rueda sobre suelo puede ser más complejo." } },
      { heading: "Distribución del peso y terreno", paragraphs: ["Una rueda necesita fuerza normal para generar tracción, pero el rover debe distribuir el peso sin sobrecargar ninguna rueda ni perder estabilidad. Un centro de masa bajo puede reducir el riesgo de vuelco; la suspensión ayuda a mantener el contacto cuando cambia el terreno. Una rueda mayor puede superar obstáculos más altos, pero también modifica la transmisión, el espacio disponible y la dirección.", "Los equipos pueden comparar diseños con pruebas controladas: usar la misma preparación de suelo, carga, pendiente y velocidad, y medir distancia, rotación de las ruedas o fuerza de arrastre. Conviene repetirlas porque el terreno granular varía de una prueba a otra."] },
      { heading: "Pruébalo: mide el deslizamiento", paragraphs: ["Marca una rueda y el suelo. Gira la rueda un número conocido de vueltas sobre una superficie firme y luego sobre material suelto. Compara el avance esperado según la circunferencia con el avance medido. Registra cuánto se hunde la rueda y repite después de preparar la superficie de la misma manera."] },
    ],
    activity: "Compara una rueda sobre papel firme y sobre una bandeja con granos sueltos. Registra las vueltas y la distancia recorrida para estimar dónde ocurre el deslizamiento.",
    conclusion: "La tracción es el resultado conjunto del diseño de las ruedas, la carga, el control y el terreno. La ingeniería fiable de rovers sustituye las conjeturas por pruebas repetibles y registros claros.",
    references: [{ label: "NASA — Engineering Design Challenge: Gaining Traction on Mars", url: "https://www.nasa.gov/wp-content/uploads/2024/01/edc-01-gtom-facilitation-guide-glenn-edc-508.pdf" }, { label: "NASA — Flight Testing Newton's Laws", url: "https://www.nasa.gov/stem-content/flight-testing-newtons-laws/" }],
  },
  {
    slug: "design-prototyping",
    title: "Diseño de ingeniería y prototipado",
    category: "Diseño y pruebas",
    difficulty: "Inicial",
    minutes: 8,
    image: withBaseUrl("/assets/nasa/shared/mars-yard-rover-mobility-test.webp"),
    alt: "Un modelo de ingeniería de rover deja huellas en el terreno de pruebas simulado del JPL",
    dek: "Un prototipo es una herramienta de aprendizaje: ayuda a responder una pregunta de diseño antes de comprometerse con un sistema final.",
    intro: "El diseño de ingeniería comienza con una necesidad y un conjunto de restricciones. El equipo define qué significa tener éxito, explora conceptos, construye un modelo o prototipo, lo prueba y usa la evidencia para mejorar el diseño. El ciclo no es lineal: los resultados de nuevas pruebas suelen revelar requisitos o suposiciones que deben revisarse.",
    sections: [
      { heading: "Distingue necesidad, criterios y restricciones", paragraphs: ["Una necesidad describe el problema que se quiere resolver. Los criterios indican cómo se evaluará el éxito, por ejemplo, la altura que se puede superar o la carga útil. Las restricciones limitan las soluciones: disponibilidad de materiales, dimensiones, normas de seguridad, tiempo o presupuesto. Escribirlas por separado permite ver los compromisos.", "Un requisito debe ser lo bastante claro como para poder verificarse. «Fácil de conducir» es impreciso; un requisito medible podría indicar el radio de giro con una carga y sobre una superficie definidas. El valor debe provenir del proyecto, no inventarse después de la prueba."] },
      { heading: "Prototipa para responder una pregunta", paragraphs: ["Un prototipo puede ser un boceto, una simulación, un modelo a escala, un subsistema o un ensamblaje completo. El nivel de detalle adecuado depende de la incertidumbre que se investiga. Una maqueta de cartón puede revelar problemas de alcance y espacio; un banco de pruebas de ruedas puede comparar la tracción; un prototipo estructural puede explorar la rigidez.", "Los materiales educativos de la NASA destacan construir, probar, evaluar y perfeccionar. Un prototipo útil no tiene que ser bonito ni estar completo. Su valor está en la evidencia que aporta sobre un riesgo o una decisión de diseño concretos."] },
      { heading: "Haz pruebas reproducibles", paragraphs: ["Antes de probar, define la pregunta, las variables, el equipo, el procedimiento, los controles de seguridad y los criterios de éxito. Cuando sea posible, cambia una variable independiente, mide el resultado de forma consistente y registra las anomalías. Repetir las pruebas ayuda a determinar si una diferencia es fiable o se debe a la variación.", "Después, compara los resultados con el criterio. Si el diseño falla, identifica la causa y decide qué cambiar. Si pasa, documenta las condiciones probadas y las limitaciones restantes: superar una prueba en una condición no demuestra un rendimiento universal."] },
      { heading: "Pruébalo: mejora un puente", paragraphs: ["Construye un puente de papel entre dos apoyos separados a una distancia fija. Define una cantidad máxima de material y una carga de prueba. Mide la deformación o la carga al fallar y luego modifica una característica. Mantén la misma distancia y método de carga, y explica el compromiso que introduce el cambio."] },
    ],
    activity: "Construye, prueba y perfecciona un puente de papel. Fotografía cada versión y relaciona cada cambio con la evidencia medida.",
    conclusion: "Un buen diseño de ingeniería hace visible la incertidumbre. Una pregunta clara, una prueba justa y un registro honesto convierten los prototipos en conocimiento útil para todo el equipo.",
    references: [{ label: "NASA JPL Education — Engineering Design Process", url: "https://www.jpl.nasa.gov/edu/resources/image/engineering-design-process-flow-chart/" }, { label: "NASA — Engineering Design Process STEMonstration", url: "https://www.nasa.gov/stem-content/stemonstrations-engineering-design-process/" }, { label: "NASA Science — From Idea to Physical Prototype", url: "https://science.nasa.gov/eclips/videos/from-idea-to-physical-prototype/" }],
  },
  {
    slug: "embedded-electronics",
    title: "Electrónica y sistemas embebidos",
    category: "Electrónica y control",
    difficulty: "Intermedio",
    minutes: 9,
    image: withBaseUrl("/assets/nasa/education/rover-motor-controller.webp"),
    alt: "Técnicos integran un controlador de motor en el rover Mars 2020",
    dek: "La electrónica embebida conecta sensores, computación, comunicaciones y actuadores, y gestiona la energía limitada y los entornos exigentes.",
    intro: "Un sistema embebido es una computadora integrada en un producto mayor para realizar funciones específicas. En un rover, el hardware embebido lee sensores, controla motores, supervisa temperatura y energía, registra datos y se comunica con otros subsistemas. La fiabilidad depende de que el hardware, el software y sus interfaces trabajen en conjunto.",
    sections: [
      { heading: "Señales, sensores y actuadores", paragraphs: ["Un sensor convierte una magnitud física en una señal que una computadora puede medir. Un convertidor analógico-digital muestrea el voltaje y lo representa con valores numéricos; algunos sensores digitales se comunican mediante buses seriales. Un actuador convierte órdenes eléctricas en movimiento u otro efecto físico.", "Cada interfaz tiene límites de voltaje, corriente, temporización, tolerancia al ruido y formato de datos. Los ingenieros especifican esos límites y verifican que los componentes conectados sean compatibles. Una lectura sin unidades, calibración o marca de tiempo puede inducir a error."] },
      { heading: "Muestreo y resolución", paragraphs: ["Un controlador digital toma muestras de las señales en instantes discretos. Una frecuencia de muestreo demasiado baja puede pasar por alto cambios importantes; una demasiado alta puede desperdiciar capacidad de procesamiento y almacenamiento. La resolución determina el menor incremento digital que representa un convertidor, pero la precisión también depende del ruido, la calibración y toda la cadena de medición.", "En una rueda de rover, un codificador puede medir la rotación. Para convertir las vueltas en distancia se necesita conocer la geometría de la rueda y suponer que no patina; esa suposición puede fallar sobre suelo suelto."] , equation: { expression: "distancia ≈ vueltas × π × diámetro", explanation: "Si una rueda rueda sin deslizar, una vuelta recorre aproximadamente una circunferencia. El deslizamiento hace que la distancia real sobre el suelo sea menor o diferente." } },
      { heading: "Energía y gestión de fallos", paragraphs: ["La electrónica debe mantenerse dentro de los límites de voltaje, corriente y temperatura. El arranque de un motor puede causar picos de corriente; las líneas de alimentación compartidas pueden transmitir ruido y los conectores pueden aflojarse con la vibración. La protección y la supervisión pueden detectar sobrecorriente o sobrecalentamiento.", "Los sistemas espaciales deben considerar la radiación y largos periodos sin reparación. La NASA describe las computadoras e interfaces del rover Perseverance como diseñadas para los requisitos de su misión. Un microcontrolador de aula sirve para aprender estos principios, pero eso no significa que esté calificado para uso espacial."] },
      { heading: "Pruébalo: registra un sensor", paragraphs: ["Conecta un sensor apropiado de bajo voltaje a un microcontrolador siguiendo su documentación. Registra la hora, el valor sin procesar y las unidades disponibles. Repite la medición en dos condiciones controladas y observa el ruido. Respeta las especificaciones eléctricas de la placa y las normas de seguridad del laboratorio."] },
    ],
    activity: "Registra durante un periodo las lecturas de un sensor de luz o distancia y grafícalas. Identifica el ruido, el tiempo de respuesta y una limitación del sensor.",
    conclusion: "Los sistemas embebidos son más que código en una placa. Su fiabilidad depende de interfaces correctas, contexto de medición, diseño de energía, gestión de fallos y pruebas del sistema completo.",
    references: [{ label: "NASA Science — Perseverance rover components", url: "https://science.nasa.gov/mission/mars-2020-perseverance/rover-components/" }, { label: "NASA — Autonomous Systems & Robotics", url: "https://www.nasa.gov/intelligent-systems-division/autonomous-systems-and-robotics/" }],
  },
  {
    slug: "ai-robotics",
    title: "Inteligencia artificial aplicada a la robótica",
    category: "Robótica y software",
    difficulty: "Avanzado",
    minutes: 10,
    image: withBaseUrl("/assets/nasa/education/astrobee-autonomous-robots.webp"),
    alt: "Dos robots Astrobee de vuelo libre dentro del laboratorio Kibo de la Estación Espacial Internacional",
    dek: "La inteligencia artificial puede ayudar a los robots a interpretar datos y elegir entre opciones, pero los sistemas de misión siguen necesitando límites, verificación y supervisión humana.",
    intro: "La inteligencia artificial reúne métodos para tareas como clasificación, predicción, planificación y apoyo a decisiones. La robótica combina esos métodos con sensores y acciones físicas. Un robot que reconoce un obstáculo todavía necesita una regla segura para decidir qué hacer, y los ingenieros deben comprender cómo afectan los errores a la misión.",
    sections: [
      { heading: "La percepción es una inferencia", paragraphs: ["Una cámara registra valores de píxeles, no una descripción lista del mundo. Un sistema de percepción puede estimar dónde está un objeto o clasificar una escena, pero la iluminación, el polvo, las sombras, una geometría inusual y el ruido del sensor pueden cambiar el resultado.", "Una probabilidad no es una certeza. Los sistemas deben evaluarse con datos representativos, incluidos casos distintos de los ejemplos de entrenamiento. También hay que examinar falsos positivos y negativos, porque sus consecuencias pueden ser diferentes."] },
      { heading: "De la predicción a la acción", paragraphs: ["Un planificador elige acciones según un objetivo, un modelo de resultados posibles y ciertas restricciones. Después, un controlador ejecuta una acción y comprueba el resultado. La inteligencia artificial puede contribuir a la percepción o la planificación, mientras que el control convencional y los monitores de seguridad aplican los límites. La arquitectura depende de la tarea y del riesgo.", "En un hábitat tripulado, un sistema razonable puede priorizar evitar colisiones y detenerse con claridad. En la exploración planetaria, puede identificar una ruta transitable, pero también informar la incertidumbre y permitir la revisión de un operador cuando sea necesario."] },
      { heading: "Verificación y uso responsable", paragraphs: ["Los ingenieros prueban la cadena completa: entrada del sensor, salida del modelo, decisión, respuesta del actuador y recuperación. Definen condiciones de operación, supervisan el rendimiento y especifican qué ocurre si la confianza es baja o faltan datos. Cuando el diseño de la misión lo requiere, los operadores necesitan información comprensible y una forma de intervenir.", "El trabajo de la NASA en sistemas autónomos incluye sistemas de asesoramiento, automatización y agentes autónomos para distintas misiones. Esos términos describen grados diferentes de independencia; no implican que todos los sistemas utilicen aprendizaje automático."] },
      { heading: "Pruébalo: audita un clasificador", paragraphs: ["Clasifica un conjunto pequeño de imágenes de terrenos para rovers con un modelo sencillo o mediante una actividad de etiquetado manual. Crea una tabla de confusión y revisa los errores. Pregunta si las categorías ayudan a tomar decisiones de conducción y qué sensor o regla adicional podría reducir el riesgo."] },
    ],
    activity: "Crea una matriz de confusión para un clasificador de terreno y analiza qué error sería más arriesgado para el planificador de rutas de un rover.",
    conclusion: "La inteligencia artificial es más útil en robótica cuando su función está definida, sus límites se miden y sus decisiones se integran con controles y sistemas de seguridad. La inteligencia no elimina la necesidad del criterio de ingeniería.",
    references: [{ label: "NASA — Autonomous Systems & Robotics", url: "https://www.nasa.gov/intelligent-systems-division/autonomous-systems-and-robotics/" }, { label: "NASA — Robotics", url: "https://www.nasa.gov/robotics/" }, { label: "NASA — CADRE", url: "https://www.nasa.gov/cooperative-autonomous-distributed-robotic-exploration-cadre/" }],
  },
  {
    slug: "space-exploration",
    title: "Exploración espacial y tecnologías del futuro",
    category: "Ciencia planetaria",
    difficulty: "Inicial",
    minutes: 9,
    image: withBaseUrl("/assets/nasa/education/artemis-lunar-crater.webp"),
    alt: "La superficie lunar y las sombras de un cráter fotografiadas durante Artemis II",
    dek: "Las misiones de exploración combinan objetivos científicos, transporte, comunicaciones, factores humanos y desarrollo tecnológico a grandes distancias.",
    intro: "La exploración espacial es una cadena de decisiones que comienza con una pregunta y termina con evidencia enviada a la Tierra o con nuevas capacidades desarrolladas en el espacio. Los diseñadores de misión eligen en conjunto destinos, instrumentos, trayectorias, energía, comunicaciones y operaciones. Cada decisión influye en lo que se puede aprender y en los riesgos que deben gestionarse.",
    sections: [
      { heading: "De la pregunta a la misión", paragraphs: ["Una pregunta científica determina qué observaciones importan. El concepto de misión analiza dónde y cuándo observar, qué instrumentos hacen falta, cómo se almacenarán y devolverán los datos y qué condiciones ambientales debe soportar la nave.", "La exploración puede utilizar orbitadores, módulos de aterrizaje, rovers, telescopios, naves tripuladas o redes de robots pequeños. Ninguna arquitectura es la mejor para todas las preguntas. Las observaciones remotas pueden cartografiar regiones extensas; los instrumentos de superficie ofrecen mediciones locales y las muestras permiten análisis de laboratorio en la Tierra."] },
      { heading: "Viajes, comunicaciones y operaciones", paragraphs: ["Las naves siguen trayectorias determinadas por la gravedad y la propulsión. Los equipos planifican teniendo en cuenta la geometría orbital, el combustible, las ventanas de lanzamiento, la radiación y las condiciones térmicas. La comunicación por radio está limitada por la distancia, la orientación de las antenas, la energía y las estaciones terrestres disponibles.", "Como las señales viajan a velocidad finita, las naves lejanas no siempre se pueden controlar en tiempo real. Las funciones autónomas y las operaciones cuidadosamente secuenciadas ayudan a continuar entre oportunidades de comunicación; mientras tanto, los equipos supervisan el estado de la nave mediante telemetría."] },
      { heading: "La tecnología avanza con las misiones", paragraphs: ["Las nuevas capacidades de exploración suelen basarse en demostraciones y aprendizajes de misiones anteriores. Pueden incluir mejores sistemas de energía, navegación, comunicaciones, movilidad en superficie, mantenimiento en el espacio y materiales avanzados. Una demostración prueba una capacidad en un entorno definido, pero no demuestra automáticamente que esté lista para cualquier misión futura.", "Las tecnologías futuras también deben apoyar a las personas. Los vuelos espaciales tripulados requieren soporte vital, protección contra la radiación, consideraciones médicas, espacios de trabajo e interfaces fiables, además de propulsión y navegación."] },
      { heading: "Pruébalo: diseña una ficha de misión", paragraphs: ["Elige una pregunta sobre la superficie de un planeta. Selecciona un orbitador, módulo de aterrizaje, rover o método de retorno de muestras. Enumera una medición, una necesidad de energía, un reto de comunicación y un riesgo. Explica qué evidencia demostraría que la misión respondió la pregunta."] },
    ],
    activity: "Crea un concepto de misión de una página con una pregunta científica, destino, plataforma, medición, plan de comunicación y criterio de éxito comprobable.",
    conclusion: "La exploración avanza cuando las preguntas ambiciosas se convierten en planes de misión comprobables. Las tecnologías futuras son valiosas cuando amplían lo que se puede observar, medir o realizar de forma segura.",
    references: [{ label: "NASA Science — Mars Exploration Program", url: "https://science.nasa.gov/planetary-science/programs/mars-exploration/" }, { label: "NASA — Artemis", url: "https://www.nasa.gov/humans-in-space/artemis/" }, { label: "NASA — Autonomous Systems & Robotics", url: "https://www.nasa.gov/intelligent-systems-division/autonomous-systems-and-robotics/" }],
  },
];

export function filterEducationArticles(query: string, category: string, difficulty: string) {
  const normalize = (value: string) => value.normalize("NFD").replace(/\p{Diacritic}/gu, "").toLocaleLowerCase();
  const term = normalize(query.trim());
  return EDUCATION_ARTICLES.filter((article) => {
    const matchesText = !term || normalize(`${article.title} ${article.dek} ${article.category}`).includes(term);
    return matchesText && (category === "Todos los temas" || article.category === category) && (difficulty === "Todos los niveles" || article.difficulty === difficulty);
  });
}
import { withBaseUrl } from "@/lib/base-url";

