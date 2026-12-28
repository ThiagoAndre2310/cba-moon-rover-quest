import type { ArticleBody } from "../types";

const r = String.raw;

const body: ArticleBody = {
  blocks: [
    {
      type: "paragraph",
      text: "Puentes, grúas, cuadros de bicicleta y chasis tubulares comparten una forma: el triángulo. No es una moda de diseño, es geometría.",
    },
    { type: "heading", id: "la-forma-que-no-se-deforma", text: "La forma que no se deforma" },
    {
      type: "paragraph",
      text: "Une cuatro barras por sus extremos con pasadores y obtendrás un cuadrilátero que se aplasta con un dedo: sus ángulos pueden cambiar sin que cambie la longitud de ninguna barra. Con tres barras eso es imposible. Los tres lados fijan los tres ángulos, y para deformar el triángulo habría que estirar o acortar una barra.",
    },
    {
      type: "diagram",
      diagram: "triangulos",
      caption: "Un marco de cuatro barras articuladas se deforma; al añadir una diagonal queda dividido en triángulos y se vuelve rígido.",
    },
    {
      type: "paragraph",
      text: r`Para una estructura plana hecha de barras articuladas hay una regla de conteo: con $j$ nudos hacen falta al menos $m$ barras para que sea rígida.`,
    },
    { type: "equation", tex: r`m = 2j - 3` },
    {
      type: "paragraph",
      text: "Un triángulo cumple la regla (3 nudos, 3 barras). Un cuadrilátero necesita 5 barras: sus cuatro lados y una diagonal.",
    },
    { type: "heading", id: "tension-y-compresion", text: "Tensión y compresión" },
    {
      type: "paragraph",
      text: r`En una estructura triangulada ideal, las barras solo se estiran o se comprimen a lo largo de su eje, que es la forma en que un tubo resiste mejor. Tomemos un triángulo simétrico con una carga $P$ en el vértice superior y barras inclinadas un ángulo $\alpha$ respecto a la base. El equilibrio del nudo superior da la compresión $C$ de cada barra inclinada, y el de un apoyo da la tensión $T$ de la base:`,
    },
    {
      type: "equation",
      tex: r`C = \frac{P}{2\,\sin\alpha} \qquad T = \frac{P}{2\,\tan\alpha}`,
    },
    {
      type: "example",
      title: "Un triángulo con 1000 N encima",
      steps: [
        r`Datos de ejemplo: $P = 1000\ \mathrm{N}$ y $\alpha = 60^{\circ}$.`,
        r`Compresión en cada barra inclinada: $C = 1000 / (2 \times 0{,}866) \approx 577\ \mathrm{N}$.`,
        r`Tensión en la base: $T = 1000 / (2 \times 1{,}732) \approx 289\ \mathrm{N}$.`,
        "Si el triángulo fuera más bajo, con un ángulo menor, las dos fuerzas crecerían: las estructuras muy planas trabajan más.",
      ],
    },
    { type: "heading", id: "del-esfuerzo-al-material", text: "De la fuerza al material" },
    {
      type: "paragraph",
      text: r`Para saber si una barra aguanta se compara el esfuerzo, la fuerza repartida en el área de su sección, con lo que resiste el material:`,
    },
    { type: "equation", tex: r`\sigma = \frac{F}{A}` },
    {
      type: "example",
      title: "Un tubo de aluminio",
      steps: [
        r`Tubo de ejemplo de $25\ \mathrm{mm}$ de diámetro exterior y $2\ \mathrm{mm}$ de pared: $A = \tfrac{\pi}{4}\,(25^{2} - 21^{2}) \approx 144{,}5\ \mathrm{mm^2}$.`,
        r`Esfuerzo con $577\ \mathrm{N}$: $\sigma = 577 / 144{,}5 \approx 4\ \mathrm{MPa}$.`,
        r`El aluminio 6061-T6 empieza a deformarse de forma permanente cerca de $270\ \mathrm{MPa}$: hay un margen muy amplio.`,
      ],
    },
    {
      type: "paragraph",
      text: "El margen real es menor de lo que sugiere esa cuenta. Una barra larga y delgada puede doblarse de lado por pandeo mucho antes de alcanzar ese esfuerzo, las uniones concentran carga y un golpe contra una roca multiplica las fuerzas. Por eso un diseño se revisa con simulación y se confirma con ensayos.",
    },
    {
      type: "note",
      text: "Para experimentar: arma un cuadrado y un triángulo con palitos de helado y chinches. Empuja una esquina de cada uno y luego añade una diagonal al cuadrado.",
    },
  ],
  references: [
    {
      text: "Beer, F., Johnston, E. R. y Mazurek, D. Mecánica vectorial para ingenieros: Estática. McGraw-Hill.",
    },
    {
      text: "Budynas, R. y Nisbett, J. Shigley's Mechanical Engineering Design. McGraw-Hill.",
    },
  ],
};

export default body;
