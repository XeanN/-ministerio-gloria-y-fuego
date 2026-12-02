// Datos estáticos de la trivia bíblica: tipos, opciones de tema y preguntas por nivel.
// Consumido por: BibleTriviaGame. Contenido revisado por el equipo del ministerio.

export type TriviaTheme = "Todos los temas" | "Antiguo Testamento" | "Vida de Jesús" | "Fe y Oración";

export type TriviaQuestion = {
  id: string;
  theme: Exclude<TriviaTheme, "Todos los temas">;
  prompt: string;
  options: readonly string[];
  answerIndex: number;
  verseRef: string;
  verseText: string;
};

export type TriviaLevel = {
  id: "semilla" | "discipulo" | "sabiduria";
  name: string;
  badge: string;
  description: string;
  pointsPerQuestion: number;
  questions: readonly TriviaQuestion[];
};

export const THEME_OPTIONS: readonly TriviaTheme[] = [
  "Todos los temas",
  "Antiguo Testamento",
  "Vida de Jesús",
  "Fe y Oración",
];

export const TRIVIA_LEVELS: readonly TriviaLevel[] = [
  {
    id: "semilla",
    name: "Nivel 1 · Semilla",
    badge: "Básico",
    description: "Historias fundamentales de la Biblia ideales para niños y primeros pasos.",
    pointsPerQuestion: 10,
    questions: [
      {
        id: "s1",
        theme: "Antiguo Testamento",
        prompt: "¿Quién construyó el arca por instrucción de Dios?",
        options: ["Moisés", "Noé", "Abraham", "José"],
        answerIndex: 1,
        verseRef: "Génesis 6:13-14",
        verseText:
          "«Hazte un arca de madera de gofer; harás aposentos en el arca, y la calafatearás con brea por dentro y por fuera.»",
      },
      {
        id: "s2",
        theme: "Vida de Jesús",
        prompt: "¿En qué ciudad nació Jesús?",
        options: ["Nazaret", "Jerusalén", "Belén", "Jericó"],
        answerIndex: 2,
        verseRef: "Mateo 2:1",
        verseText: "«Cuando Jesús nació en Belén de Judea en días del rey Herodes...»",
      },
      {
        id: "s3",
        theme: "Vida de Jesús",
        prompt: "¿Con qué alimento multiplicado dio de comer Jesús a una gran multitud?",
        options: ["Trigo y uvas", "Cinco panes y dos peces", "Miel y leche", "Higos y aceitunas"],
        answerIndex: 1,
        verseRef: "Juan 6:9-11",
        verseText: "«Aquí está un muchacho, que tiene cinco panes de cebada y dos pececillos...»",
      },
      {
        id: "s4",
        theme: "Antiguo Testamento",
        prompt: "¿Cuál es el primer libro de toda la Biblia?",
        options: ["Éxodo", "Salmos", "Génesis", "Mateo"],
        answerIndex: 2,
        verseRef: "Génesis 1:1",
        verseText: "«En el principio creó Dios los cielos y la tierra.»",
      },
      {
        id: "s5",
        theme: "Vida de Jesús",
        prompt: "¿A quién llamó Jesús diciendo «Venid en pos de mí, y os haré pescadores de hombres»?",
        options: ["Simón Pedro y Andrés", "Zaqueo y Nicodemo", "Lázaro y Esteban", "Pablo y Bernabé"],
        answerIndex: 0,
        verseRef: "Mateo 4:18-19",
        verseText: "«Y les dijo: Venid en pos de mí, y os haré pescadores de hombres.»",
      },
      {
        id: "s6",
        theme: "Fe y Oración",
        prompt: "Según el Salmo 23, ¿quién es nuestro pastor que hace que nada nos falte?",
        options: ["El rey David", "Jehová", "Un ángel", "El profeta Elías"],
        answerIndex: 1,
        verseRef: "Salmos 23:1",
        verseText: "«Jehová es mi pastor; nada me faltará.»",
      },
    ],
  },
  {
    id: "discipulo",
    name: "Nivel 2 · Discípulo",
    badge: "Intermedio",
    description: "Enseñanzas de Jesús, salmos y hechos clave de la iglesia primitiva.",
    pointsPerQuestion: 15,
    questions: [
      {
        id: "d1",
        theme: "Vida de Jesús",
        prompt: "¿Cuál es la primera bienaventuranza que pronunció Jesús en el Sermón del Monte?",
        options: [
          "Bienaventurados los mansos",
          "Bienaventurados los pobres en espíritu",
          "Bienaventurados los pacificadores",
          "Bienaventurados los de limpio corazón",
        ],
        answerIndex: 1,
        verseRef: "Mateo 5:3",
        verseText: "«Bienaventurados los pobres en espíritu, porque de ellos es el reino de los cielos.»",
      },
      {
        id: "d2",
        theme: "Vida de Jesús",
        prompt: "¿Cuántos días estuvo Lázaro en el sepulcro antes de que Jesús lo resucitara?",
        options: ["Dos días", "Tres días", "Cuatro días", "Siete días"],
        answerIndex: 2,
        verseRef: "Juan 11:17",
        verseText:
          "«Vino, pues, Jesús, y halló que hacía ya cuatro días que Lázaro estaba en el sepulcro.»",
      },
      {
        id: "d3",
        theme: "Fe y Oración",
        prompt: "¿Qué fruto del Espíritu menciona primero el apóstol Pablo en Gálatas 5:22?",
        options: ["Paz", "Gozo", "Paciencia", "Amor"],
        answerIndex: 3,
        verseRef: "Gálatas 5:22",
        verseText:
          "«Mas el fruto del Espíritu es amor, gozo, paz, paciencia, benignidad, bondad, fe...»",
      },
      {
        id: "d4",
        theme: "Fe y Oración",
        prompt: "¿En qué fiesta descendió el Espíritu Santo sobre los discípulos en Jerusalén?",
        options: ["Pascua", "Pentecostés", "Tabernáculos", "Purim"],
        answerIndex: 1,
        verseRef: "Hechos 2:1-4",
        verseText: "«Cuando llegó el día de Pentecostés, estaban todos unánimes juntos.»",
      },
      {
        id: "d5",
        theme: "Antiguo Testamento",
        prompt:
          "¿Qué libro de la Biblia contiene el verso «Lámpara es a mis pies tu palabra, y lumbrera a mi camino»?",
        options: ["Proverbios", "Eclesiastés", "Salmos", "Isaías"],
        answerIndex: 2,
        verseRef: "Salmos 119:105",
        verseText: "«Lámpara es a mis pies tu palabra, y lumbrera a mi camino.»",
      },
      {
        id: "d6",
        theme: "Antiguo Testamento",
        prompt: "¿Qué rey joven pidió a Dios «corazón entendido para juzgar a tu pueblo»?",
        options: ["Saúl", "Salomón", "Josías", "Ezequías"],
        answerIndex: 1,
        verseRef: "1 Reyes 3:9",
        verseText: "«Da, pues, a tu siervo corazón entendido para juzgar a tu pueblo...»",
      },
    ],
  },
  {
    id: "sabiduria",
    name: "Nivel 3 · Sabiduría",
    badge: "Desafío",
    description:
      "Detalles proféticos, cartas apostólicas y personajes del Antiguo y Nuevo Testamento.",
    pointsPerQuestion: 20,
    questions: [
      {
        id: "w1",
        theme: "Antiguo Testamento",
        prompt: "¿Qué profeta vio un valle de huesos secos que cobraron vida por el Espíritu de Dios?",
        options: ["Jeremías", "Ezequiel", "Isaías", "Oseas"],
        answerIndex: 1,
        verseRef: "Ezequiel 37:1-5",
        verseText:
          "«La mano de Jehová vino sobre mí, y me llevó en el Espíritu de Jehová, y me puso en medio de un valle que estaba lleno de huesos.»",
      },
      {
        id: "w2",
        theme: "Fe y Oración",
        prompt: "¿A qué iglesia escribió Pablo que mantuvieran la paz que sobrepasa todo entendimiento?",
        options: ["Éfeso", "Corinto", "Filipos", "Colosas"],
        answerIndex: 2,
        verseRef: "Filipenses 4:7",
        verseText:
          "«Y la paz de Dios, que sobrepasa todo entendimiento, guardará vuestros corazones y vuestros pensamientos en Cristo Jesús.»",
      },
      {
        id: "w3",
        theme: "Antiguo Testamento",
        prompt: "¿Quién dijo «Yo y mi casa serviremos a Jehová»?",
        options: ["Caleb", "Josué", "Gedeón", "Samuel"],
        answerIndex: 1,
        verseRef: "Josué 24:15",
        verseText: "«...pero yo y mi casa serviremos a Jehová.»",
      },
      {
        id: "w4",
        theme: "Antiguo Testamento",
        prompt:
          "¿Qué mujer fue jueza y profetisa en Israel, recordada junto a Barac en un cántico de victoria?",
        options: ["Rut", "Débora", "Ester", "Ana"],
        answerIndex: 1,
        verseRef: "Jueces 4:4",
        verseText:
          "«Gobernaba en aquel tiempo a Israel una mujer, Débora, profetisa, mujer de Lapidot.»",
      },
      {
        id: "w5",
        theme: "Fe y Oración",
        prompt: "Según Hebreos 11:1, ¿qué es la fe?",
        options: [
          "La certeza de lo que se espera, la convicción de lo que no se ve",
          "El cumplimiento estricto de los sacrificios",
          "La sabiduría acumulada de los antiguos",
          "El silencio frente a las pruebas",
        ],
        answerIndex: 0,
        verseRef: "Hebreos 11:1",
        verseText:
          "«Es, pues, la fe la certeza de lo que se espera, la convicción de lo que no se ve.»",
      },
      {
        id: "w6",
        theme: "Vida de Jesús",
        prompt: "¿Qué dijo Jesús en Juan 14:6 sobre sí mismo?",
        options: [
          "Yo soy el buen pastor solamente",
          "Yo soy el camino, y la verdad, y la vida",
          "Yo soy el profeta de Galilea",
          "Yo soy la raíz de David únicamente",
        ],
        answerIndex: 1,
        verseRef: "Juan 14:6",
        verseText:
          "«Jesús le dijo: Yo soy el camino, y la verdad, y la vida; nadie viene al Padre, sino por mí.»",
      },
    ],
  },
];
