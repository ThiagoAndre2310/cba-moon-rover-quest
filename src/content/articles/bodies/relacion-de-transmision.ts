import type { ArticleBody } from "../types";

const r = String.raw;

const body: ArticleBody = {
  blocks: [
    {
      type: "paragraph",
      text: "Una transmisión no crea energía: la reparte. Cambia fuerza por velocidad o velocidad por fuerza, y la proporción exacta se obtiene contando dientes.",
    },
    { type: "heading", id: "contar-dientes", text: "Contar dientes" },
    {
      type: "paragraph",
      text: r`En una transmisión por cadena, cada diente del plato (la rueda dentada de los pedales) arrastra un eslabón, y cada eslabón mueve un diente del piñón (la rueda dentada del eje). Si el plato tiene $N_{1}$ dientes y el piñón $N_{2}$, por cada vuelta de pedal la rueda da:`,
    },
    {
      type: "equation",
      tex: r`i = \frac{N_{1}}{N_{2}}`,
      note: r`$i$ es la relación de transmisión: vueltas de rueda por cada vuelta de pedal.`,
    },
    {
      type: "diagram",
      diagram: "transmision",
      caption: "Plato, cadena y piñón. La relación depende solo del número de dientes de cada uno.",
    },
    { type: "heading", id: "cuanto-avanza", text: "Cuánto avanza por pedalada" },
    {
      type: "paragraph",
      text: r`Una rueda de diámetro $d$ avanza su perímetro, $\pi d$, en cada vuelta. La distancia recorrida por cada vuelta de pedal se llama desarrollo:`,
    },
    { type: "equation", tex: r`D = \pi\,d\,i` },
    {
      type: "example",
      title: "Una relación corta para subir",
      steps: [
        r`Datos de ejemplo: plato de $N_{1} = 22$ dientes, piñón de $N_{2} = 34$ y rueda de $d = 0{,}66\ \mathrm{m}$.`,
        r`Relación: $i = 22 / 34 \approx 0{,}647$.`,
        r`Desarrollo: $D = \pi \times 0{,}66 \times 0{,}647 \approx 1{,}34\ \mathrm{m}$ por pedalada.`,
        r`A una vuelta de pedal por segundo, la velocidad es de unos $1{,}34\ \mathrm{m/s}$.`,
      ],
    },
    { type: "heading", id: "fuerza-en-el-suelo", text: "La fuerza que llega al suelo" },
    {
      type: "paragraph",
      text: r`El par (o torque) es la fuerza multiplicada por la distancia al eje de giro. En una transmisión ideal la potencia se conserva, de modo que si la rueda gira más despacio que los pedales, su par es mayor en la misma proporción:`,
    },
    {
      type: "equation",
      tex: r`\tau_{\text{rueda}} = \frac{\tau_{\text{pedal}}}{i} \qquad F_{\text{suelo}} = \frac{\tau_{\text{rueda}}}{d/2}`,
    },
    {
      type: "example",
      title: "De la pierna a la rueda",
      steps: [
        r`Una fuerza de $300\ \mathrm{N}$ sobre una biela de $0{,}17\ \mathrm{m}$ produce $\tau_{\text{pedal}} = 51\ \mathrm{N\,m}$.`,
        r`En la rueda: $\tau_{\text{rueda}} = 51 / 0{,}647 \approx 78{,}8\ \mathrm{N\,m}$.`,
        r`En el suelo: $F = 78{,}8 / 0{,}33 \approx 239\ \mathrm{N}$.`,
        r`Comprobación: la potencia en el pedal es $51 \times 2\pi \approx 320\ \mathrm{W}$ y en el suelo $239 \times 1{,}34 \approx 320\ \mathrm{W}$. Coinciden.`,
      ],
    },
    {
      type: "paragraph",
      text: "Una transmisión real pierde una pequeña parte en fricción, pero la conclusión se mantiene: una relación menor que uno da más fuerza y menos velocidad, y una mayor que uno hace lo contrario. Elegirla es decidir para qué tramo del recorrido se optimiza el vehículo.",
    },
    {
      type: "note",
      text: "Para experimentar: en una bicicleta con cambios, cuenta los dientes de un plato y de dos piñones. Marca el suelo y mide cuánto avanza con una vuelta de pedal en cada combinación.",
    },
  ],
  references: [
    {
      text: "Budynas, R. y Nisbett, J. Shigley's Mechanical Engineering Design. McGraw-Hill.",
    },
    {
      text: "OpenStax. University Physics, Volume 1, capítulo 10: Fixed-Axis Rotation.",
      url: "https://openstax.org/details/books/university-physics-volume-1",
    },
  ],
};

export default body;
