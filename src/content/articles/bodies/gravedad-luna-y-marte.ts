import type { ArticleBody } from "../types";

const r = String.raw;

const body: ArticleBody = {
  blocks: [
    {
      type: "paragraph",
      text: "Un vehículo de exploración se diseña en la Tierra, pero trabaja en otro mundo. Lo primero que cambia al llegar es la gravedad: el mismo rover pesa mucho menos en la Luna o en Marte, aunque su masa sea exactamente la misma.",
    },
    { type: "heading", id: "de-donde-sale-g", text: "De dónde sale el valor de g" },
    {
      type: "paragraph",
      text: r`La ley de gravitación universal dice que dos masas se atraen con una fuerza proporcional a ambas e inversamente proporcional al cuadrado de la distancia que las separa. Si una de ellas es un planeta de masa $M$ y radio $R$, y la otra un objeto sobre su superficie, la aceleración con la que cae ese objeto es:`,
    },
    {
      type: "equation",
      tex: r`g = \frac{G\,M}{R^{2}}`,
      note: r`$G = 6{,}674 \times 10^{-11}\ \mathrm{N\,m^2/kg^2}$ es la constante de gravitación universal.`,
    },
    {
      type: "paragraph",
      text: "La aceleración no depende de la masa del objeto que cae: solo de la masa y del tamaño del mundo. Un planeta pequeño puede tener una gravedad apreciable si es denso, y uno grande puede tener poca si su masa está muy repartida.",
    },
    {
      type: "example",
      title: "Calcular g en la Luna",
      steps: [
        r`Masa de la Luna: $M = 7{,}342 \times 10^{22}\ \mathrm{kg}$. Radio medio: $R = 1{,}7374 \times 10^{6}\ \mathrm{m}$.`,
        r`Numerador: $G\,M = 6{,}674 \times 10^{-11} \times 7{,}342 \times 10^{22} \approx 4{,}90 \times 10^{12}$.`,
        r`Denominador: $R^{2} \approx 3{,}02 \times 10^{12}\ \mathrm{m^2}$.`,
        r`Resultado: $g \approx 1{,}62\ \mathrm{m/s^2}$, cerca de una sexta parte de los $9{,}81\ \mathrm{m/s^2}$ de la Tierra.`,
      ],
    },
    {
      type: "paragraph",
      text: r`El mismo cálculo con los datos de Marte ($M = 6{,}417 \times 10^{23}\ \mathrm{kg}$, $R = 3{,}3895 \times 10^{6}\ \mathrm{m}$) da $g \approx 3{,}73\ \mathrm{m/s^2}$, algo más de un tercio de la terrestre.`,
    },
    {
      type: "diagram",
      diagram: "gravedad",
      caption: "Aceleración de la gravedad en la superficie de la Tierra, Marte y la Luna.",
    },
    { type: "heading", id: "peso-y-masa", text: "Peso y masa no son lo mismo" },
    {
      type: "paragraph",
      text: "La masa mide cuánta materia tiene un cuerpo y cuánto se resiste a cambiar su movimiento. El peso es la fuerza con la que un mundo tira de esa masa:",
    },
    { type: "equation", tex: r`W = m\,g` },
    {
      type: "example",
      title: "El mismo conjunto en tres mundos",
      steps: [
        r`Tomemos un conjunto de $m = 200\ \mathrm{kg}$ entre vehículo y ocupantes (un valor de ejemplo, no una medida del rover del equipo).`,
        r`En la Tierra: $W = 200 \times 9{,}81 = 1962\ \mathrm{N}$.`,
        r`En Marte: $W = 200 \times 3{,}73 = 746\ \mathrm{N}$.`,
        r`En la Luna: $W = 200 \times 1{,}62 = 324\ \mathrm{N}$.`,
      ],
    },
    { type: "heading", id: "que-cambia-al-conducir", text: "Qué cambia al conducir" },
    {
      type: "paragraph",
      text: "Con menos peso, subir una pendiente cuesta menos fuerza y las ruedas se hunden menos. Pero hay una trampa: la masa sigue siendo la misma, así que el vehículo conserva toda su inercia mientras que el agarre de las ruedas, que depende del peso, se reduce.",
    },
    {
      type: "paragraph",
      text: r`La mayor frenada que permite el suelo es $a = \mu\,g$, donde $\mu$ es el coeficiente de fricción. La distancia para detenerse desde una velocidad $v$ resulta:`,
    },
    { type: "equation", tex: r`d = \frac{v^{2}}{2\,\mu\,g}` },
    {
      type: "paragraph",
      text: "Con el mismo suelo y la misma velocidad, frenar en la Luna exige unas seis veces más distancia que en la Tierra. Lo mismo ocurre con las curvas: hay que tomarlas más despacio. Por eso los vehículos de exploración se conducen con suavidad aunque parezcan livianos.",
    },
    {
      type: "note",
      text: "Para experimentar: deja caer dos objetos de masa distinta desde la misma altura y cronometra. Después calcula cuánto tardarían en caer desde esa altura en la Luna.",
    },
  ],
  references: [
    {
      text: "NASA Space Science Data Coordinated Archive. Moon Fact Sheet.",
      url: "https://nssdc.gsfc.nasa.gov/planetary/factsheet/moonfact.html",
    },
    {
      text: "NASA Space Science Data Coordinated Archive. Mars Fact Sheet.",
      url: "https://nssdc.gsfc.nasa.gov/planetary/factsheet/marsfact.html",
    },
    {
      text: "OpenStax. University Physics, Volume 1, capítulo 13: Gravitation.",
      url: "https://openstax.org/details/books/university-physics-volume-1",
    },
  ],
};

export default body;
