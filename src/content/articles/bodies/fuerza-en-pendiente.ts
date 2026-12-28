import type { ArticleBody } from "../types";

const r = String.raw;

const body: ArticleBody = {
  blocks: [
    {
      type: "paragraph",
      text: "Cualquiera que haya pedaleado cuesta arriba conoce la respuesta con las piernas. Ponerla en números permite algo más útil: decidir antes de construir si una transmisión, una rueda o un equipo de pilotos pueden con una rampa.",
    },
    { type: "heading", id: "el-plano-inclinado", text: "El plano inclinado" },
    {
      type: "paragraph",
      text: r`Sobre una pendiente de ángulo $\theta$, el peso $m\,g$ se reparte en dos componentes. Una empuja al vehículo contra el suelo; la otra tira de él cuesta abajo y es la que hay que vencer para subir.`,
    },
    {
      type: "diagram",
      diagram: "pendiente",
      caption: "El peso se descompone en una parte perpendicular al suelo y otra paralela a la pendiente.",
    },
    {
      type: "equation",
      tex: r`F_{\parallel} = m\,g\,\sin\theta \qquad N = m\,g\,\cos\theta`,
      note: r`$F_{\parallel}$ es la componente paralela a la pendiente y $N$ la fuerza normal.`,
    },
    { type: "heading", id: "resistencia-a-la-rodadura", text: "La resistencia a la rodadura" },
    {
      type: "paragraph",
      text: r`Una rueda real deforma el suelo y se deforma ella misma, y eso consume energía. El efecto se resume en un coeficiente de rodadura $C_{rr}$ que multiplica a la fuerza normal. En pavimento firme es muy pequeño; en grava o arena suelta crece mucho.`,
    },
    {
      type: "equation",
      tex: r`F = m\,g\,\left(\sin\theta + C_{rr}\cos\theta\right)`,
      note: "Fuerza total necesaria para subir a velocidad constante.",
    },
    {
      type: "example",
      title: "Una rampa de 10°",
      steps: [
        r`Datos de ejemplo (no son medidas del rover del equipo): $m = 200\ \mathrm{kg}$, $\theta = 10^{\circ}$, $C_{rr} = 0{,}05$.`,
        r`Peso: $m\,g = 200 \times 9{,}81 = 1962\ \mathrm{N}$.`,
        r`Componente de la pendiente: $1962 \times \sin 10^{\circ} \approx 341\ \mathrm{N}$.`,
        r`Rodadura: $0{,}05 \times 1962 \times \cos 10^{\circ} \approx 97\ \mathrm{N}$.`,
        r`Total: $F \approx 437\ \mathrm{N}$, parecido a sostener una carga de unos 45 kg.`,
      ],
    },
    { type: "heading", id: "de-la-fuerza-a-la-potencia", text: "De la fuerza a la potencia" },
    {
      type: "paragraph",
      text: "La fuerza dice si se puede subir; la potencia dice a qué ritmo. Es el producto de la fuerza por la velocidad:",
    },
    { type: "equation", tex: r`P = F\,v` },
    {
      type: "paragraph",
      text: r`Subir la rampa del ejemplo a $1\ \mathrm{m/s}$ pide unos $437\ \mathrm{W}$. Repartidos entre dos personas son cerca de $220\ \mathrm{W}$ cada una: un esfuerzo intenso que solo se sostiene un rato. Si la potencia disponible es fija, la única salida es subir más despacio, y de eso se encarga la transmisión.`,
    },
    {
      type: "paragraph",
      text: r`En la Luna, con $g = 1{,}62\ \mathrm{m/s^2}$, la misma rampa pediría unos $72\ \mathrm{N}$: la sexta parte.`,
    },
    {
      type: "note",
      text: "Para experimentar: tira de un carrito cargado con un dinamómetro sobre una tabla inclinada. Mide la fuerza a distintos ángulos y compárala con la fórmula.",
    },
  ],
  references: [
    {
      text: "OpenStax. University Physics, Volume 1, capítulos 5 a 7: Newton's Laws, Applications, Work and Kinetic Energy.",
      url: "https://openstax.org/details/books/university-physics-volume-1",
    },
    {
      text: "Feynman, R., Leighton, R. y Sands, M. The Feynman Lectures on Physics, vol. I.",
      url: "https://www.feynmanlectures.caltech.edu/I_toc.html",
    },
    { text: "Gillespie, T. D. Fundamentals of Vehicle Dynamics. SAE International, 1992." },
  ],
};

export default body;
