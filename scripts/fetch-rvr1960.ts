import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";

type RawBook = {
  abbrev: string;
  name?: string;
  chapters: string[][];
};

type Testament = "AT" | "NT";

type CanonicalBook = {
  id: string;
  name: string;
  abbrev: string;
  testament: Testament;
  slug: string;
};

const SOURCE_URL = "https://raw.githubusercontent.com/thiagobodruk/bible/master/json/es_rvr1960.json";

const CANONICAL_BOOKS: readonly CanonicalBook[] = [
  // Antiguo Testamento (39)
  { id: "01-genesis", name: "Génesis", abbrev: "Gn", testament: "AT", slug: "genesis" },
  { id: "02-exodo", name: "Éxodo", abbrev: "Éx", testament: "AT", slug: "exodo" },
  { id: "03-levitico", name: "Levítico", abbrev: "Lv", testament: "AT", slug: "levitico" },
  { id: "04-numeros", name: "Números", abbrev: "Nm", testament: "AT", slug: "numeros" },
  { id: "05-deuteronomio", name: "Deuteronomio", abbrev: "Dt", testament: "AT", slug: "deuteronomio" },
  { id: "06-josue", name: "Josué", abbrev: "Jos", testament: "AT", slug: "josue" },
  { id: "07-jueces", name: "Jueces", abbrev: "Jue", testament: "AT", slug: "jueces" },
  { id: "08-rut", name: "Rut", abbrev: "Rt", testament: "AT", slug: "rut" },
  { id: "09-1-samuel", name: "1 Samuel", abbrev: "1 S", testament: "AT", slug: "1-samuel" },
  { id: "10-2-samuel", name: "2 Samuel", abbrev: "2 S", testament: "AT", slug: "2-samuel" },
  { id: "11-1-reyes", name: "1 Reyes", abbrev: "1 R", testament: "AT", slug: "1-reyes" },
  { id: "12-2-reyes", name: "2 Reyes", abbrev: "2 R", testament: "AT", slug: "2-reyes" },
  { id: "13-1-cronicas", name: "1 Crónicas", abbrev: "1 Cr", testament: "AT", slug: "1-cronicas" },
  { id: "14-2-cronicas", name: "2 Crónicas", abbrev: "2 Cr", testament: "AT", slug: "2-cronicas" },
  { id: "15-esdras", name: "Esdras", abbrev: "Esd", testament: "AT", slug: "esdras" },
  { id: "16-nehemias", name: "Nehemías", abbrev: "Neh", testament: "AT", slug: "nehemias" },
  { id: "17-ester", name: "Ester", abbrev: "Est", testament: "AT", slug: "ester" },
  { id: "18-job", name: "Job", abbrev: "Job", testament: "AT", slug: "job" },
  { id: "19-salmos", name: "Salmos", abbrev: "Sal", testament: "AT", slug: "salmos" },
  { id: "20-proverbios", name: "Proverbios", abbrev: "Pr", testament: "AT", slug: "proverbios" },
  { id: "21-eclesiastes", name: "Eclesiastés", abbrev: "Ec", testament: "AT", slug: "eclesiastes" },
  { id: "22-cantares", name: "Cantares", abbrev: "Cnt", testament: "AT", slug: "cantares" },
  { id: "23-isaias", name: "Isaías", abbrev: "Is", testament: "AT", slug: "isaias" },
  { id: "24-jeremias", name: "Jeremías", abbrev: "Jer", testament: "AT", slug: "jeremias" },
  { id: "25-lamentaciones", name: "Lamentaciones", abbrev: "Lm", testament: "AT", slug: "lamentaciones" },
  { id: "26-ezequiel", name: "Ezequiel", abbrev: "Ez", testament: "AT", slug: "ezequiel" },
  { id: "27-daniel", name: "Daniel", abbrev: "Dn", testament: "AT", slug: "daniel" },
  { id: "28-oseas", name: "Oseas", abbrev: "Os", testament: "AT", slug: "oseas" },
  { id: "29-joel", name: "Joel", abbrev: "Jl", testament: "AT", slug: "joel" },
  { id: "30-amos", name: "Amós", abbrev: "Am", testament: "AT", slug: "amos" },
  { id: "31-abdias", name: "Abdías", abbrev: "Abd", testament: "AT", slug: "abdias" },
  { id: "32-jonas", name: "Jonás", abbrev: "Jon", testament: "AT", slug: "jonas" },
  { id: "33-miqueas", name: "Miqueas", abbrev: "Mi", testament: "AT", slug: "miqueas" },
  { id: "34-nahum", name: "Nahúm", abbrev: "Nah", testament: "AT", slug: "nahum" },
  { id: "35-habacuc", name: "Habacuc", abbrev: "Hab", testament: "AT", slug: "habacuc" },
  { id: "36-sofonias", name: "Sofonías", abbrev: "Sof", testament: "AT", slug: "sofonias" },
  { id: "37-hageo", name: "Hageo", abbrev: "Hag", testament: "AT", slug: "hageo" },
  { id: "38-zacarias", name: "Zacarías", abbrev: "Zac", testament: "AT", slug: "zacarias" },
  { id: "39-malaquias", name: "Malaquías", abbrev: "Mal", testament: "AT", slug: "malaquias" },
  // Nuevo Testamento (27)
  { id: "40-mateo", name: "Mateo", abbrev: "Mt", testament: "NT", slug: "mateo" },
  { id: "41-marcos", name: "Marcos", abbrev: "Mr", testament: "NT", slug: "marcos" },
  { id: "42-lucas", name: "Lucas", abbrev: "Lc", testament: "NT", slug: "lucas" },
  { id: "43-juan", name: "Juan", abbrev: "Jn", testament: "NT", slug: "juan" },
  { id: "44-hechos", name: "Hechos", abbrev: "Hch", testament: "NT", slug: "hechos" },
  { id: "45-romanos", name: "Romanos", abbrev: "Ro", testament: "NT", slug: "romanos" },
  { id: "46-1-corintios", name: "1 Corintios", abbrev: "1 Co", testament: "NT", slug: "1-corintios" },
  { id: "47-2-corintios", name: "2 Corintios", abbrev: "2 Co", testament: "NT", slug: "2-corintios" },
  { id: "48-galatas", name: "Gálatas", abbrev: "Gá", testament: "NT", slug: "galatas" },
  { id: "49-efesios", name: "Efesios", abbrev: "Ef", testament: "NT", slug: "efesios" },
  { id: "50-filipenses", name: "Filipenses", abbrev: "Fil", testament: "NT", slug: "filipenses" },
  { id: "51-colosenses", name: "Colosenses", abbrev: "Col", testament: "NT", slug: "colosenses" },
  { id: "52-1-tesalonicenses", name: "1 Tesalonicenses", abbrev: "1 Ts", testament: "NT", slug: "1-tesalonicenses" },
  { id: "53-2-tesalonicenses", name: "2 Tesalonicenses", abbrev: "2 Ts", testament: "NT", slug: "2-tesalonicenses" },
  { id: "54-1-timoteo", name: "1 Timoteo", abbrev: "1 Ti", testament: "NT", slug: "1-timoteo" },
  { id: "55-2-timoteo", name: "2 Timoteo", abbrev: "2 Ti", testament: "NT", slug: "2-timoteo" },
  { id: "56-tito", name: "Tito", abbrev: "Tit", testament: "NT", slug: "tito" },
  { id: "57-filemon", name: "Filemón", abbrev: "Flm", testament: "NT", slug: "filemon" },
  { id: "58-hebreos", name: "Hebreos", abbrev: "He", testament: "NT", slug: "hebreos" },
  { id: "59-santiago", name: "Santiago", abbrev: "Stg", testament: "NT", slug: "santiago" },
  { id: "60-1-pedro", name: "1 Pedro", abbrev: "1 P", testament: "NT", slug: "1-pedro" },
  { id: "61-2-pedro", name: "2 Pedro", abbrev: "2 P", testament: "NT", slug: "2-pedro" },
  { id: "62-1-juan", name: "1 Juan", abbrev: "1 Jn", testament: "NT", slug: "1-juan" },
  { id: "63-2-juan", name: "2 Juan", abbrev: "2 Jn", testament: "NT", slug: "2-juan" },
  { id: "64-3-juan", name: "3 Juan", abbrev: "3 Jn", testament: "NT", slug: "3-juan" },
  { id: "65-judas", name: "Judas", abbrev: "Jud", testament: "NT", slug: "judas" },
  { id: "66-apocalipsis", name: "Apocalipsis", abbrev: "Ap", testament: "NT", slug: "apocalipsis" },
];

async function main() {
  console.log(`Descargando RVR1960 desde ${SOURCE_URL}...`);
  const response = await fetch(SOURCE_URL);
  if (!response.ok) {
    throw new Error(`Error al descargar JSON (${response.status} ${response.statusText})`);
  }

  const rawText = (await response.text()).replace(/^\uFEFF/, "");
  const rawBooks = JSON.parse(rawText) as RawBook[];

  if (!Array.isArray(rawBooks) || rawBooks.length !== CANONICAL_BOOKS.length) {
    throw new Error(`Se esperaban 66 libros y se recibieron ${Array.isArray(rawBooks) ? rawBooks.length : "no-array"}`);
  }

  const outDir = path.join(process.cwd(), "public", "data", "biblia");
  const indexPath = path.join(process.cwd(), "src", "data", "biblia-index.ts");

  await mkdir(outDir, { recursive: true });
  await mkdir(path.dirname(indexPath), { recursive: true });

  const indexEntries = [];

  for (let i = 0; i < rawBooks.length; i += 1) {
    const raw = rawBooks[i];
    const meta = CANONICAL_BOOKS[i];
    const chapters = raw.chapters.map((chapter) =>
      chapter.map((verse) => verse.trim().replace(/\s+/g, " ")),
    );

    const bookPayload = {
      id: meta.id,
      name: meta.name,
      abbrev: meta.abbrev,
      testament: meta.testament,
      slug: meta.slug,
      chapters,
    };

    const filePath = path.join(outDir, `${meta.slug}.json`);
    await writeFile(filePath, JSON.stringify(bookPayload), "utf8");

    indexEntries.push({
      id: meta.id,
      name: meta.name,
      abbrev: meta.abbrev,
      testament: meta.testament,
      chaptersCount: chapters.length,
      slug: meta.slug,
    });
  }

  const indexContent = `/* Generado por scripts/fetch-rvr1960.ts — 66 libros Reina Valera 1960 */

export type Testament = "AT" | "NT";

export type BibleBookIndex = {
  id: string;
  name: string;
  abbrev: string;
  testament: Testament;
  chaptersCount: number;
  slug: string;
};

export const BIBLE_INDEX: readonly BibleBookIndex[] = ${JSON.stringify(indexEntries, null, 2)} as const;
`;

  await writeFile(indexPath, indexContent, "utf8");
  console.log(`Listo: ${indexEntries.length} libros guardados en public/data/biblia/ y src/data/biblia-index.ts`);
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
