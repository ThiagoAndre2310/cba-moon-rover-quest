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
      { heading: "Fuerzas y vuelo", paragraphs: ["En un avión convencional en vuelo estable y nivelado, la sustentación equilibra el peso y el empuje equilibra la resistencia. Se trata de relaciones contables útiles, no de una explicación completa de la sustentación. El flujo de aire, la distribución de la presión, la geometría del ala y el ángulo de ataque contribuyen todos ellos, y el flujo real puede ser complejo.", "Los ingenieros estudian esas interacciones mediante análisis, mediciones en túneles de viento y pruebas de vuelo. Una prueba resulta más útil cuando su objetivo es específico: por ejemplo, si un cambio en la forma del ala altera la sustentación o la resistencia a una velocidad y un ángulo determinados.",], equation: { expression: "L ≈ W   and   T ≈ D", explanation: "Para un vuelo estable y nivelado: la sustentación L equilibra aproximadamente el peso W, mientras que el empuje T equilibra aproximadamente la resistencia D." } },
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
      { heading: "Structures and failure", paragraphs: ["A chassis sees tension, compression, bending, torsion and vibration. Engineers consider load paths: where a force enters, how it travels through the structure and where it exits. Sharp corners and holes can concentrate stress, so geometry and joints matter as much as material choice.", "Un factor de seguridad compara la capacidad con la carga prevista, pero no sustituye a los casos de carga realistas ni a las pruebas. La fatiga puede causar daños bajo cargas repetidas inferiores a la carga de rotura única."] },
      { heading: "Try it: compare wheel diameter", paragraphs: ["Build a small cart with interchangeable wheel sizes. Keep total mass and surface as consistent as possible. Measure how much force is needed to roll over the same low obstacle. Repeat trials and note whether wheel size changed clearance, traction or steering behavior."] },
    ],
    activity: "Draw a free-body diagram for a cart on a ramp. Label the forces and predict what changes when the ramp gets steeper.",
    conclusion: "Mechanical design connects forces to geometry, materials and motion. Equations narrow the possibilities; careful tests reveal how the complete mechanism behaves.",
    references: [{ label: "NASA Science — Perseverance rover components", url: "https://science.nasa.gov/mission/mars-2020-perseverance/rover-components/" }, { label: "NASA — Engineering design process", url: "https://www.nasa.gov/stem-content/stemonstrations-engineering-design-process/" }],
  },
  {
    slug: "robotics-autonomy",
    title: "Robótica y sistemas autónomos",
    category: "Robótica y software",
    difficulty: "Intermedio",
    minutes: 10,
    image: withBaseUrl("/assets/nasa/education/cadre-autonomy-test.webp"),
    alt: "A CADRE development rover conducting an autonomous driving test in JPL's Mars Yard",
    dek: "Robots sense, estimate, plan and act; autonomy is the carefully bounded ability to perform some of those steps without continuous human direction.",
    intro: "A robot is a physical system that can sense its surroundings and act on them. An autonomous system uses onboard computation to make or execute decisions within specified goals and limits. Autonomy does not mean unlimited intelligence: it means that selected tasks can continue when human input is delayed, unavailable or inefficient.",
    sections: [
      { heading: "The sense–estimate–plan–act loop", paragraphs: ["Sensors produce measurements: a camera provides images, an encoder estimates wheel rotation, and an inertial sensor reports changes in motion. A state estimator combines measurements to infer the robot's position or movement. A planner selects a route or action; a controller turns that plan into motor commands.", "Every stage has uncertainty. A camera may be confused by shadows; wheel rotation may not equal distance traveled if a wheel slips. A robust robot checks whether observations agree and has a safe response when confidence is low."] },
      { heading: "Feedback makes control", paragraphs: ["Open-loop control sends a command without checking the result. Closed-loop control measures the outcome and adjusts the command. A thermostat is a familiar feedback system: it compares measured temperature with a target and changes heating accordingly.", "For mobile robots, feedback helps compensate for disturbances and imperfect models. But a controller can only work within its sensor quality, actuator limits and model assumptions."] , equation: { expression: "e(t) = r(t) − y(t)", explanation: "Control error e is the difference between the reference r and measured output y. A controller uses that error to choose an action." } },
      { heading: "Distributed robots", paragraphs: ["A multi-robot team may cover more ground or collect measurements from several locations. Coordination requires each robot to know enough about shared goals, local position and communication status. Communication can be intermittent, so plans need graceful behavior when links are lost.", "NASA's CADRE project is developing small robots to demonstrate cooperative autonomous exploration. The mission illustrates an important principle: autonomy must be designed around a specific job, environment and safety envelope."] },
      { heading: "Try it: build a paper controller", paragraphs: ["Make a small grid map and choose a target. Write a rule such as: move forward if the next cell is clear; otherwise turn and re-check. Test it on several maps. List the cases your rules cannot handle, then add one explicit rule instead of vaguely saying the robot should 'be smarter.'"] },
    ],
    activity: "Create a decision table for a rover facing clear ground, a detected obstacle, uncertain sensor data and a lost communication link.",
    conclusion: "Useful autonomy combines sensing, models, planning, control and safety checks. The quality of a robot is measured by how reliably it handles the conditions its designers anticipated—and how safely it responds when they did not.",
    references: [{ label: "NASA — Autonomous Systems & Robotics", url: "https://www.nasa.gov/intelligent-systems-division/autonomous-systems-and-robotics/" }, { label: "NASA — CADRE", url: "https://www.nasa.gov/cooperative-autonomous-distributed-robotic-exploration-cadre/" }],
  },
  {
    slug: "materials-structures",
    title: "Ciencia de materiales e ingeniería estructural",
    category: "Materiales y estructuras",
    difficulty: "Intermedio",
    minutes: 9,
    image: withBaseUrl("/assets/nasa/education/cad-3d-coronagraph-system.webp"),
    alt: "Engineers assemble a space instrument beside its digital model at JPL",
    dek: "Choosing a material means balancing strength, stiffness, mass, temperature, radiation, manufacturing and the way a part will fail.",
    intro: "A material's name alone does not tell an engineer whether it is suitable. Composition, processing, shape, joints, temperature and load history all influence performance. Materials science explains structure and properties; structural engineering uses that knowledge to ensure a design carries its loads with acceptable deformation and risk.",
    sections: [
      { heading: "Strength is not stiffness", paragraphs: ["Strength describes how much stress a material can withstand before yielding or breaking. Stiffness describes resistance to elastic deformation and is related to elastic modulus. A strong material may still flex too much for an optical instrument, while a stiff structure may be heavy or brittle.", "Density matters because launch and mobility systems have mass limits. Engineers compare material properties in context and include manufacturing method, joints, inspection and repairability."] , equation: { expression: "σ = F / A", explanation: "For a simple axial load, average normal stress σ equals force F divided by cross-sectional area A. Local stresses can be higher near holes, joints or sharp changes in shape." } },
      { heading: "Environment changes the answer", paragraphs: ["Space hardware may experience vacuum, radiation, large temperature changes, vibration at launch and long periods without physical access. Thermal expansion can shift alignment. Repeated cycles can contribute to fatigue. Outgassing can contaminate sensitive surfaces. Designers therefore test materials and assemblies against the actual mission environment.", "A rover wheel is a useful example of system-level materials design. NASA describes Perseverance wheels as aluminum with curved titanium spokes. The wheel must balance mass, traction and durability over rough ground; the material choice is only one part of that design."] },
      { heading: "From coupon test to structure", paragraphs: ["A small material coupon test can measure a property under controlled conditions, but it cannot by itself prove that a full assembly is safe. A built structure also includes joints, tolerances, manufacturing variation and load paths. Engineers combine analysis with component, subsystem and system tests.", "Finite-element analysis can help estimate stress and deformation, but its results depend on mesh quality, boundary conditions, material models and assumptions. Simulation is evidence to be checked, not a substitute for validation."] },
      { heading: "Try it: compare beam stiffness", paragraphs: ["Use identical strips of paper or card. Compare flat, folded and corrugated shapes under the same small load and support spacing. Record deflection. Keep the material and span fixed so geometry is the main variable. Do not interpret this classroom test as a material strength certification."] },
    ],
    activity: "Test three beam cross-sections with equal material and span. Measure deflection under the same load, then explain why the test is limited.",
    conclusion: "Materials and structures are inseparable. Engineers select materials for measured properties, shape them to create useful load paths, and verify the resulting assembly in relevant conditions.",
    references: [{ label: "NASA Science — Perseverance rover components", url: "https://science.nasa.gov/mission/mars-2020-perseverance/rover-components/" }, { label: "NASA — Engineering design process", url: "https://www.nasa.gov/stem-content/stemonstrations-engineering-design-process/" }],
  },
  {
    slug: "motion-traction",
    title: "Física del movimiento y la tracción",
    category: "Física y movimiento",
    difficulty: "Inicial",
    minutes: 7,
    image: withBaseUrl("/assets/nasa/shared/herc-students-rover.webp"),
    alt: "A student-built human-powered rover moving across gravel in the HERC course",
    dek: "A rover advances when its wheels can create useful ground forces without wasting energy in slip, deformation or vibration.",
    intro: "Traction is the interaction that lets a wheel push against the ground and move a vehicle. A tire or wheel does not simply 'grab' the surface: contact forces, load, geometry and material properties all affect whether it rolls, slips or sinks. On a rover course, these effects become visible at every loose patch and obstacle.",
    sections: [
      { heading: "Motion follows net force", paragraphs: ["Newton's second law connects the net force on a system with its acceleration. If forward drive force exceeds opposing forces, the rover speeds up; if they balance, speed is constant; if resistance wins, it slows. Resistance can include rolling resistance, slope, bearing losses and air drag.", "At steady speed on level ground, drive force balances the total opposing force. On an incline, part of the rover's weight acts downhill and must also be overcome."] , equation: { expression: "ΣF = m a", explanation: "Net force ΣF equals mass m multiplied by acceleration a. This is a vector relationship: direction matters." } },
      { heading: "Friction and slip", paragraphs: ["Static friction acts when surfaces do not slide relative to each other at the contact. It can transmit a driving force up to a limit that depends on normal force and the contact conditions. Once a wheel spins faster than the vehicle advances, some input energy produces slip and heat rather than forward travel.", "A simplified friction model is useful for reasoning but rough soil is not a uniform block. Granular material can shear, compact and move around a wheel, so measured traction depends strongly on soil and wheel geometry."] , equation: { expression: "|Fₜ| ≤ μₛ N", explanation: "In a simple dry-friction model, tangential force Fₜ is limited by coefficient μₛ times normal force N. Real soil-wheel behavior can be more complex." } },
      { heading: "Weight distribution and terrain", paragraphs: ["A wheel needs normal force to create traction, but a rover must distribute weight without overloading any wheel or losing stability. A low center of mass can improve resistance to tipping; suspension helps maintain contact as the terrain changes. A larger wheel may improve obstacle clearance but can change gearing, packaging and steering.", "Teams can compare designs with controlled tests: use the same soil preparation, load, slope and speed, and measure distance, wheel rotation or pull force. Repeat trials because granular terrain varies from one run to the next."] },
      { heading: "Try it: measure slip", paragraphs: ["Mark a wheel and the ground. Turn the wheel through a known number of rotations on a firm surface and then on loose material. Compare the expected travel from circumference with measured travel. Record wheel sink and repeat after preparing the surface the same way."] },
    ],
    activity: "Compare a wheel on firm paper and a tray of loose grains. Track wheel turns and rover distance to estimate where slip occurs.",
    conclusion: "Traction is a system outcome involving wheel design, load, control and terrain. Reliable rover engineering replaces guesses with repeatable tests and clear records.",
    references: [{ label: "NASA — Engineering Design Challenge: Gaining Traction on Mars", url: "https://www.nasa.gov/wp-content/uploads/2024/01/edc-01-gtom-facilitation-guide-glenn-edc-508.pdf" }, { label: "NASA — Flight Testing Newton's Laws", url: "https://www.nasa.gov/stem-content/flight-testing-newtons-laws/" }],
  },
  {
    slug: "design-prototyping",
    title: "Diseño de ingeniería y prototipado",
    category: "Diseño y pruebas",
    difficulty: "Inicial",
    minutes: 8,
    image: withBaseUrl("/assets/nasa/shared/mars-yard-rover-mobility-test.webp"),
    alt: "A Mars rover engineering model leaving tracks in JPL's simulated terrain test yard",
    dek: "A prototype is a learning instrument: it helps teams answer a design question before committing to a final system.",
    intro: "Engineering design begins with a need and a set of constraints. A team clarifies what success means, explores concepts, builds a model or prototype, tests it and uses the evidence to improve the design. The cycle is not a straight line; new test results often reveal that requirements or assumptions need attention.",
    sections: [
      { heading: "Separate need, criteria and constraints", paragraphs: ["A need describes the problem to solve. Criteria describe how success will be judged, such as obstacle clearance or payload capacity. Constraints limit the solution, such as material availability, dimensions, safety rules, time or budget. Writing these separately makes trade-offs visible.", "A requirement should be clear enough to verify. 'Easy to drive' is vague; a measurable requirement might specify a turning radius under a defined load and surface. The exact value should come from the project—not be invented after the test."] },
      { heading: "Prototype to answer a question", paragraphs: ["A prototype can be a sketch, simulation, scale model, subsystem or full assembly. The appropriate fidelity depends on the uncertainty being investigated. A cardboard mock-up may reveal reach and packaging issues; a wheel test rig may compare traction; a structural prototype may explore stiffness.", "NASA's education materials emphasize building, testing, evaluating and refining. A useful prototype is not necessarily pretty or complete. Its value is the evidence it produces about a specific risk or design choice."] },
      { heading: "Make tests reproducible", paragraphs: ["Before a test, define the question, variables, equipment, procedure, safety controls and success criteria. Change one independent variable when practical, measure the outcome consistently and record anomalies. Repeated trials help show whether a difference is reliable or just variation.", "After testing, compare results with the criterion. If the design fails, identify why and decide what to change. If it passes, document the tested conditions and remaining limitations; a pass under one condition does not prove universal performance."] },
      { heading: "Try it: iterate a bridge", paragraphs: ["Build a paper bridge between two supports with a fixed span. State a maximum material amount and a test load. Test, record deflection or load at failure, then modify one feature. Keep the span and loading method consistent and explain the trade-off introduced by your change."] },
    ],
    activity: "Run a build–test–refine cycle on a paper bridge. Photograph each revision and connect each change to measured evidence.",
    conclusion: "Good engineering design makes uncertainty visible. A clear question, fair test and honest record turn prototypes into knowledge the whole team can use.",
    references: [{ label: "NASA JPL Education — Engineering Design Process", url: "https://www.jpl.nasa.gov/edu/resources/image/engineering-design-process-flow-chart/" }, { label: "NASA — Engineering Design Process STEMonstration", url: "https://www.nasa.gov/stem-content/stemonstrations-engineering-design-process/" }, { label: "NASA Science — From Idea to Physical Prototype", url: "https://science.nasa.gov/eclips/videos/from-idea-to-physical-prototype/" }],
  },
  {
    slug: "embedded-electronics",
    title: "Electrónica y sistemas embebidos",
    category: "Electrónica y control",
    difficulty: "Intermedio",
    minutes: 9,
    image: withBaseUrl("/assets/nasa/education/rover-motor-controller.webp"),
    alt: "Technicians integrating a motor controller into the Mars 2020 rover",
    dek: "Embedded electronics connect sensors, computation, communication and actuators while managing limited power and harsh environments.",
    intro: "An embedded system is a computer built into a larger product to perform dedicated functions. In a rover, embedded hardware reads sensors, manages motors, monitors temperature and power, records data and communicates with other subsystems. Reliable behavior depends on hardware, software and interfaces working together.",
    sections: [
      { heading: "Signals, sensors and actuators", paragraphs: ["A sensor converts a physical quantity into a signal a computer can measure. An analog-to-digital converter samples voltage into numerical values; digital sensors may communicate through serial buses. An actuator turns electrical commands into motion or another physical effect.", "Every interface has limits: voltage range, current capacity, timing, noise tolerance and data format. Engineers specify these limits and verify that connected components are compatible. A sensor reading without units, calibration or timestamp can be misleading."] },
      { heading: "Sampling and resolution", paragraphs: ["A digital controller samples signals at discrete times. Too slow a sampling rate can miss important changes; too fast a rate can waste processing and storage. Resolution determines the smallest digital increment represented by a converter, but accuracy also depends on noise, calibration and the full measurement chain.", "For a rover wheel, an encoder may measure rotation. Converting rotations to distance requires wheel geometry and an assumption that the wheel is not slipping—an assumption that can fail on loose soil."] , equation: { expression: "distance ≈ rotations × π × diameter", explanation: "For a rolling wheel with no slip, one full revolution travels approximately one circumference. Slip makes actual ground distance smaller or otherwise different." } },
      { heading: "Power and fault handling", paragraphs: ["Electronics must stay within voltage, current and temperature limits. Motor startup can cause current spikes; shared power rails can transmit noise; connectors can loosen under vibration. Protection and monitoring can detect conditions such as overcurrent or overheating.", "Space systems add radiation and long periods without repair. NASA describes Perseverance's rover computers and interfaces as designed for mission requirements. A classroom microcontroller is useful for learning the principles, but it is not automatically space-qualified."] },
      { heading: "Try it: log a sensor", paragraphs: ["Connect a suitable low-voltage sensor to a microcontroller using its documentation. Record time, raw value and units where available. Repeat under two controlled conditions and inspect noise. Keep voltage/current within the board's specifications and follow lab safety rules."] },
    ],
    activity: "Log a light or distance sensor over time, then graph the readings. Identify noise, response time and one limitation of the sensor.",
    conclusion: "Embedded systems are more than code on a board. Reliable behavior comes from correct interfaces, measurement context, power design, fault handling and tests of the complete system.",
    references: [{ label: "NASA Science — Perseverance rover components", url: "https://science.nasa.gov/mission/mars-2020-perseverance/rover-components/" }, { label: "NASA — Autonomous Systems & Robotics", url: "https://www.nasa.gov/intelligent-systems-division/autonomous-systems-and-robotics/" }],
  },
  {
    slug: "ai-robotics",
    title: "Inteligencia artificial aplicada a la robótica",
    category: "Robótica y software",
    difficulty: "Avanzado",
    minutes: 10,
    image: withBaseUrl("/assets/nasa/education/astrobee-autonomous-robots.webp"),
    alt: "Two Astrobee free-flying robots inside the International Space Station's Kibo laboratory",
    dek: "AI can help robots interpret data and choose among options, but mission systems still need boundaries, verification and human oversight.",
    intro: "Artificial intelligence is a broad set of methods for tasks such as classification, prediction, planning and decision support. Robotics combines those methods with sensors and physical action. A robot that recognizes an obstacle still needs a safe policy for what to do, and engineers must understand how errors affect the mission.",
    sections: [
      { heading: "Perception is an inference", paragraphs: ["A camera records pixel values, not a ready-made description of the world. A perception system may estimate where an object is or classify a scene, but lighting, dust, shadows, unusual geometry and sensor noise can change the result.", "A probability score is not certainty. Systems should be evaluated on representative data, including cases that differ from training examples. Engineers also need to examine false positives and false negatives because their consequences may not be equal."] },
      { heading: "From prediction to action", paragraphs: ["A planner selects actions using a goal, a model of possible outcomes and constraints. A controller then executes an action and checks the result. AI may contribute to perception or planning, while conventional control and safety monitors enforce limits. The architecture depends on the task and risk.", "For a robot in a crewed habitat, a reasonable system may prioritize collision avoidance and a clear stop behavior. For planetary exploration, a system may identify a traversable route but still report uncertainty and preserve operator review where needed."] },
      { heading: "Verification and responsible use", paragraphs: ["Engineers test the complete chain: sensor input, model output, decision, actuator response and recovery. They define operating conditions, monitor performance and specify what happens when confidence is low or inputs are missing. Human operators need understandable status and a way to intervene when the mission design requires it.", "NASA's autonomous-systems work includes advisors, automation and autonomous agents across mission contexts. These labels describe different degrees of independent behavior; they do not imply that every system uses machine learning."] },
      { heading: "Try it: audit a classifier", paragraphs: ["Sort a small set of rover-terrain images into categories using a simple model or a human labeling exercise. Build a confusion table and inspect errors. Ask whether the categories are useful for a driving decision and what extra sensor or rule could reduce risk."] },
    ],
    activity: "Create a confusion matrix for a terrain classifier and discuss which error would be riskier for a rover route planner.",
    conclusion: "AI is most useful in robotics when its role is precise, its limits are measured and its decisions are integrated with controls and safety systems. Intelligence does not remove the need for engineering judgment.",
    references: [{ label: "NASA — Autonomous Systems & Robotics", url: "https://www.nasa.gov/intelligent-systems-division/autonomous-systems-and-robotics/" }, { label: "NASA — Robotics", url: "https://www.nasa.gov/robotics/" }, { label: "NASA — CADRE", url: "https://www.nasa.gov/cooperative-autonomous-distributed-robotic-exploration-cadre/" }],
  },
  {
    slug: "space-exploration",
    title: "Exploración espacial y tecnologías del futuro",
    category: "Ciencia planetaria",
    difficulty: "Inicial",
    minutes: 9,
    image: withBaseUrl("/assets/nasa/education/artemis-lunar-crater.webp"),
    alt: "The lunar surface and crater shadows photographed during Artemis II",
    dek: "Exploration missions combine science goals, transport, communications, human factors and technology development across extreme distances.",
    intro: "Space exploration is a chain of decisions that starts with a question and ends with evidence returned to Earth—or with new capability established in space. Mission designers choose destinations, instruments, trajectories, power, communications and operations together. Each choice affects what can be learned and what risks must be managed.",
    sections: [
      { heading: "From question to mission", paragraphs: ["A science question determines what observations matter. A mission concept then considers where and when to observe, what instruments are required, how data will be stored and returned, and what environmental conditions the spacecraft must survive.", "Exploration may use orbiters, landers, rovers, telescopes, crewed spacecraft or networks of small robots. No single architecture is best for every question. Remote observations can map broad regions; surface instruments provide local measurements; samples can enable laboratory analyses on Earth."] },
      { heading: "Travel, communication and operations", paragraphs: ["Spacecraft follow trajectories governed by gravity and propulsion. Mission teams plan around orbital geometry, fuel, launch opportunities, radiation and thermal conditions. Radio communication is limited by distance, antenna orientation, power and available ground stations.", "Because signals travel at finite speed, distant spacecraft cannot always be controlled in real time. Autonomous functions and carefully sequenced operations help missions continue between communication opportunities, while teams use telemetry to monitor spacecraft health."] },
      { heading: "Technology grows through missions", paragraphs: ["New exploration capability often builds on demonstrations and lessons from earlier missions. Technologies may include improved power systems, navigation, communication, surface mobility, in-space servicing and advanced materials. A technology demonstration tests a capability in a defined setting; it does not automatically prove it is ready for every future mission.", "Future technologies also need to support people. Human spaceflight includes life support, radiation protection, medical considerations, workspaces and reliable interfaces, alongside propulsion and navigation."] },
      { heading: "Try it: design a mission card", paragraphs: ["Choose one question about a planetary surface. Select an orbiter, lander, rover or sample-return approach. List one measurement, one power need, one communication challenge and one risk. Explain what evidence would tell you the mission answered its question."] },
    ],
    activity: "Create a one-page mission concept with a science question, destination, platform, measurement, communication plan and testable success criterion.",
    conclusion: "Exploration advances when ambitious questions are translated into testable mission plans. Future technologies matter when they expand what can be observed, measured or safely accomplished.",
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

