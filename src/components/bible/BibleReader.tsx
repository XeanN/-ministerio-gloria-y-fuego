"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  ArrowLeft,
  BookOpen,
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Copy,
  Eraser,
  LoaderCircle,
  Moon,
  Search,
  Share2,
  Sun,
  Type,
  X,
} from "lucide-react";
import { BIBLE_INDEX, type BibleBookIndex, type Testament } from "@/data/biblia-index";

type BibleBookData = {
  id: string;
  name: string;
  abbrev: string;
  testament: Testament;
  slug: string;
  chapters: string[][];
};

type ReadingTheme = "linen" | "sepia" | "night";
type ReadingFont = "serif" | "sans";
type HighlightColor = "light-yellow" | "peace-green" | "sky-blue";
type SelectorStep = "books" | "chapters";

type SearchHit = {
  chapter: number;
  verse: number;
  text: string;
};

type ParsedReference = {
  book: BibleBookIndex;
  chapter: number;
  verses: number[];
};

const THEME_STYLES: Record<
  ReadingTheme,
  {
    label: string;
    pageBg: string;
    barBg: string;
    cardBg: string;
    text: string;
    muted: string;
    border: string;
    pillBg: string;
    pillText: string;
    verseNum: string;
    hoverVerse: string;
    selectedBg: string;
    modalBg: string;
    inputBg: string;
  }
> = {
  linen: {
    label: "Papel Lino",
    pageBg: "bg-[#FAF8F5]",
    barBg: "bg-[#FAF8F5]/90",
    cardBg: "bg-[#F2EFE9]",
    text: "text-[#1F2421]",
    muted: "text-[#525B56]",
    border: "border-[#1B365D]/12",
    pillBg: "bg-[#EEF3F0]",
    pillText: "text-[#1B365D]",
    verseNum: "text-[#C88A36]",
    hoverVerse: "hover:bg-[#F2EFE9]/75",
    selectedBg: "bg-[#C88A36]/12",
    modalBg: "bg-[#FAF8F5]",
    inputBg: "bg-[#F2EFE9]",
  },
  sepia: {
    label: "Sepia Cálido",
    pageBg: "bg-[#F4ECD8]",
    barBg: "bg-[#F4ECD8]/92",
    cardBg: "bg-[#EAE0C8]",
    text: "text-[#3A2E21]",
    muted: "text-[#6D5C48]",
    border: "border-[#3A2E21]/15",
    pillBg: "bg-[#E6DAC0]",
    pillText: "text-[#3A2E21]",
    verseNum: "text-[#B07628]",
    hoverVerse: "hover:bg-[#EAE0C8]/75",
    selectedBg: "bg-[#C88A36]/16",
    modalBg: "bg-[#F4ECD8]",
    inputBg: "bg-[#EAE0C8]",
  },
  night: {
    label: "Noche Sereno",
    pageBg: "bg-[#141B24]",
    barBg: "bg-[#141B24]/92",
    cardBg: "bg-[#1C2633]",
    text: "text-[#E8EDF4]",
    muted: "text-[#9AA8BA]",
    border: "border-[#FAF8F5]/12",
    pillBg: "bg-[#1F2C3C]",
    pillText: "text-[#E8EDF4]",
    verseNum: "text-[#C88A36]",
    hoverVerse: "hover:bg-[#1C2633]/80",
    selectedBg: "bg-[#C88A36]/18",
    modalBg: "bg-[#1A2330]",
    inputBg: "bg-[#141B24]",
  },
};

const HIGHLIGHT_CLASSES: Record<HighlightColor, Record<ReadingTheme, string>> = {
  "light-yellow": {
    linen: "bg-[#FEF08A]/55",
    sepia: "bg-[#FDE047]/35",
    night: "bg-[#CA8A04]/30",
  },
  "peace-green": {
    linen: "bg-[#C7E6D5]/65",
    sepia: "bg-[#B8DEC9]/55",
    night: "bg-[#4A6B5D]/40",
  },
  "sky-blue": {
    linen: "bg-[#C7DCF0]/65",
    sepia: "bg-[#BDD4E8]/55",
    night: "bg-[#284875]/45",
  },
};

const BOOK_ALIASES: Record<string, string> = {
  salmo: "salmos",
  cantar: "cantares",
  "cantar de los cantares": "cantares",
  "cantico de los canticos": "cantares",
  "1 cor": "1-corintios",
  "2 cor": "2-corintios",
  "1co": "1-corintios",
  "2co": "2-corintios",
  "1 corintio": "1-corintios",
  "2 corintio": "2-corintios",
  "1 tes": "1-tesalonicenses",
  "2 tes": "2-tesalonicenses",
  "1 tim": "1-timoteo",
  "2 tim": "2-timoteo",
  "1 sam": "1-samuel",
  "2 sam": "2-samuel",
  "1 rey": "1-reyes",
  "2 rey": "2-reyes",
  "1 cro": "1-cronicas",
  "2 cro": "2-cronicas",
  "1 ped": "1-pedro",
  "2 ped": "2-pedro",
  "1 jn": "1-juan",
  "2 jn": "2-juan",
  "3 jn": "3-juan",
  jn: "juan",
  rom: "romanos",
  ef: "efesios",
  fil: "filipenses",
  col: "colosenses",
  heb: "hebreos",
  apoc: "apocalipsis",
  gn: "genesis",
  gen: "genesis",
  ex: "exodo",
  sal: "salmos",
  prov: "proverbios",
  mt: "mateo",
  mat: "mateo",
  mr: "marcos",
  mar: "marcos",
  lc: "lucas",
  luc: "lucas",
  hch: "hechos",
};

function normalizeText(value: string) {
  return value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/\s+/g, " ")
    .trim();
}

function findBookByToken(token: string): BibleBookIndex | null {
  const norm = normalizeText(token);
  if (!norm) return null;

  const aliasSlug = BOOK_ALIASES[norm];
  if (aliasSlug) {
    const match = BIBLE_INDEX.find((b) => b.slug === aliasSlug);
    if (match) return match;
  }

  // Exact match on name, abbrev, or slug
  const exact = BIBLE_INDEX.find(
    (b) => normalizeText(b.name) === norm || normalizeText(b.abbrev) === norm || b.slug === norm.replace(/\s+/g, "-"),
  );
  if (exact) return exact;

  // Prefix match (at least 2 chars)
  if (norm.length >= 2) {
    return (
      BIBLE_INDEX.find(
        (b) => normalizeText(b.name).startsWith(norm) || normalizeText(b.abbrev).startsWith(norm),
      ) ?? null
    );
  }
  return null;
}

function parseReferenceQuery(raw: string): ParsedReference | null {
  const cleaned = raw.trim().replace(/\s+/g, " ");
  const match = cleaned.match(/^([1-3]?\s*[A-Za-zÁÉÍÓÚÜÑáéíóúüñ.\s]+?)\s+(\d+)(?::(\d+)(?:-(\d+))?)?$/);
  if (!match) return null;

  const bookPart = match[1].replace(/\./g, "").trim();
  const chapter = Number(match[2]);
  const startVerse = match[3] ? Number(match[3]) : null;
  const endVerse = match[4] ? Number(match[4]) : null;

  const book = findBookByToken(bookPart);
  if (!book || Number.isNaN(chapter) || chapter < 1 || chapter > book.chaptersCount) {
    return null;
  }

  const verses: number[] = [];
  if (startVerse && startVerse >= 1) {
    const last = endVerse && endVerse >= startVerse ? Math.min(endVerse, startVerse + 20) : startVerse;
    for (let v = startVerse; v <= last; v += 1) {
      verses.push(v);
    }
  }

  return { book, chapter, verses };
}

function formatVerseSelection(verses: number[]): string {
  const sorted = [...verses].sort((a, b) => a - b);
  if (sorted.length === 0) return "";
  if (sorted.length === 1) return String(sorted[0]);

  const ranges: string[] = [];
  let start = sorted[0];
  let prev = sorted[0];

  for (let i = 1; i < sorted.length; i += 1) {
    const curr = sorted[i];
    if (curr === prev + 1) {
      prev = curr;
    } else {
      ranges.push(start === prev ? `${start}` : `${start}-${prev}`);
      start = curr;
      prev = curr;
    }
  }
  ranges.push(start === prev ? `${start}` : `${start}-${prev}`);
  return ranges.join(", ");
}

const STORAGE_PREFS_KEY = "gyf_biblia_prefs_v1";
const STORAGE_HIGHLIGHTS_KEY = "gyf_biblia_highlights_v1";

export function BibleReader() {
  const [bookSlug, setBookSlug] = useState("genesis");
  const [chapter, setChapter] = useState(1);
  const [bookData, setBookData] = useState<BibleBookData | null>(null);
  const [loadingBook, setLoadingBook] = useState(true);
  const [loadError, setLoadError] = useState<string | null>(null);

  const [theme, setTheme] = useState<ReadingTheme>("linen");
  const [font, setFont] = useState<ReadingFont>("serif");
  const [fontSize, setFontSize] = useState(19);

  // 3-step selector modal state
  const [selectorOpen, setSelectorOpen] = useState(false);
  const [selectorTestament, setSelectorTestament] = useState<Testament>("AT");
  const [selectorStep, setSelectorStep] = useState<SelectorStep>("books");
  const [selectorBook, setSelectorBook] = useState<BibleBookIndex>(BIBLE_INDEX[0]);
  const [bookFilter, setBookFilter] = useState("");

  // Smart search state
  const [searchQuery, setSearchQuery] = useState("");
  const [searchResults, setSearchResults] = useState<SearchHit[] | null>(null);
  const [searchFeedback, setSearchFeedback] = useState<string | null>(null);

  // Verse interaction & highlights
  const [selectedVerses, setSelectedVerses] = useState<number[]>([]);
  const [highlights, setHighlights] = useState<Record<string, HighlightColor>>({});
  const [copiedNotice, setCopiedNotice] = useState(false);

  const pendingScrollVerseRef = useRef<number | null>(null);
  const cacheRef = useRef<Map<string, BibleBookData>>(new Map());
  const hydratedRef = useRef(false);

  // Restore saved preferences and highlights
  useEffect(() => {
    try {
      const savedPrefs = window.localStorage.getItem(STORAGE_PREFS_KEY);
      if (savedPrefs) {
        const parsed = JSON.parse(savedPrefs) as {
          bookSlug?: string;
          chapter?: number;
          theme?: ReadingTheme;
          font?: ReadingFont;
          fontSize?: number;
        };
        if (parsed.bookSlug && BIBLE_INDEX.some((b) => b.slug === parsed.bookSlug)) {
          setBookSlug(parsed.bookSlug);
        }
        if (typeof parsed.chapter === "number" && parsed.chapter >= 1) {
          setChapter(parsed.chapter);
        }
        if (parsed.theme && ["linen", "sepia", "night"].includes(parsed.theme)) {
          setTheme(parsed.theme);
        }
        if (parsed.font && ["serif", "sans"].includes(parsed.font)) {
          setFont(parsed.font);
        }
        if (typeof parsed.fontSize === "number" && parsed.fontSize >= 15 && parsed.fontSize <= 28) {
          setFontSize(parsed.fontSize);
        }
      }

      const savedHighlights = window.localStorage.getItem(STORAGE_HIGHLIGHTS_KEY);
      if (savedHighlights) {
        setHighlights(JSON.parse(savedHighlights) as Record<string, HighlightColor>);
      }
    } catch {
      // Ignore storage errors
    } finally {
      hydratedRef.current = true;
    }
  }, []);

  // Open a cited passage when arriving from a sermon or teaching card.
  useEffect(() => {
    const reference = new URLSearchParams(window.location.search).get("ref");
    if (!reference) return;

    const parsed = parseReferenceQuery(reference);
    if (!parsed) return;

    setBookSlug(parsed.book.slug);
    setChapter(parsed.chapter);
    setSelectedVerses(parsed.verses);
    if (parsed.verses.length > 0) {
      pendingScrollVerseRef.current = parsed.verses[0];
    }
  }, []);

  useEffect(() => {
    if (!hydratedRef.current) return;
    try {
      window.localStorage.setItem(
        STORAGE_PREFS_KEY,
        JSON.stringify({ bookSlug, chapter, theme, font, fontSize }),
      );
    } catch {
      // Ignore storage errors
    }
  }, [bookSlug, chapter, theme, font, fontSize]);

  useEffect(() => {
    if (!hydratedRef.current) return;
    try {
      window.localStorage.setItem(STORAGE_HIGHLIGHTS_KEY, JSON.stringify(highlights));
    } catch {
      // Ignore storage errors
    }
  }, [highlights]);

  const currentBookIndex = useMemo(
    () => BIBLE_INDEX.findIndex((b) => b.slug === bookSlug),
    [bookSlug],
  );
  const currentBookMeta = BIBLE_INDEX[currentBookIndex] ?? BIBLE_INDEX[0];

  const loadBook = useCallback(async (slug: string) => {
    const cached = cacheRef.current.get(slug);
    if (cached) {
      setBookData(cached);
      setLoadingBook(false);
      setLoadError(null);
      return cached;
    }

    setLoadingBook(true);
    setLoadError(null);
    try {
      const response = await fetch(`/data/biblia/${slug}.json`);
      if (!response.ok) throw new Error("No se pudo cargar este libro bíblico.");
      const data = (await response.json()) as BibleBookData;
      cacheRef.current.set(slug, data);
      setBookData(data);
      return data;
    } catch (error) {
      setLoadError(error instanceof Error ? error.message : "Ocurrió un problema al cargar la lectura.");
      return null;
    } finally {
      setLoadingBook(false);
    }
  }, []);

  useEffect(() => {
    void loadBook(bookSlug);
  }, [bookSlug, loadBook]);

  // Scroll to target verse after book/chapter render
  useEffect(() => {
    if (!bookData || loadingBook) return;
    const targetVerse = pendingScrollVerseRef.current;
    if (!targetVerse) return;
    pendingScrollVerseRef.current = null;
    window.requestAnimationFrame(() => {
      const el = document.getElementById(`verso-${targetVerse}`);
      if (el) {
        el.scrollIntoView({ behavior: "smooth", block: "center" });
      }
    });
  }, [bookData, chapter, loadingBook]);

  // Close selector modal with Escape
  useEffect(() => {
    if (!selectorOpen) return;
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") setSelectorOpen(false);
    }
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [selectorOpen]);

  function navigateTo(slug: string, nextChapter: number, highlightVerses: number[] = []) {
    const meta = BIBLE_INDEX.find((b) => b.slug === slug);
    if (!meta) return;
    const safeChapter = Math.max(1, Math.min(nextChapter, meta.chaptersCount));
    setBookSlug(slug);
    setChapter(safeChapter);
    setSelectedVerses(highlightVerses);
    setSearchResults(null);
    setSearchFeedback(null);
    if (highlightVerses.length > 0) {
      pendingScrollVerseRef.current = highlightVerses[0];
    } else {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  }

  function goPrevChapter() {
    if (chapter > 1) {
      navigateTo(bookSlug, chapter - 1);
    } else if (currentBookIndex > 0) {
      const prevBook = BIBLE_INDEX[currentBookIndex - 1];
      navigateTo(prevBook.slug, prevBook.chaptersCount);
    }
  }

  function goNextChapter() {
    if (chapter < currentBookMeta.chaptersCount) {
      navigateTo(bookSlug, chapter + 1);
    } else if (currentBookIndex >= 0 && currentBookIndex < BIBLE_INDEX.length - 1) {
      const nextBook = BIBLE_INDEX[currentBookIndex + 1];
      navigateTo(nextBook.slug, 1);
    }
  }

  function openSelectorModal() {
    setSelectorTestament(currentBookMeta.testament);
    setSelectorBook(currentBookMeta);
    setSelectorStep("books");
    setBookFilter("");
    setSelectorOpen(true);
  }

  function handleSmartSearch(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const q = searchQuery.trim();
    if (!q) {
      setSearchResults(null);
      setSearchFeedback(null);
      return;
    }

    const parsed = parseReferenceQuery(q);
    if (parsed) {
      const maxVerse = parsed.verses.length > 0 ? parsed.verses : [];
      navigateTo(parsed.book.slug, parsed.chapter, maxVerse);
      return;
    }

    // Keyword search across current book
    if (!bookData) return;
    const normQuery = normalizeText(q);
    if (normQuery.length < 2) {
      setSearchFeedback("Escribe al menos 2 letras para buscar en este libro.");
      return;
    }

    const hits: SearchHit[] = [];
    // Prioritize current chapter first
    const currentChapterVerses = bookData.chapters[chapter - 1] ?? [];
    currentChapterVerses.forEach((text, idx) => {
      if (normalizeText(text).includes(normQuery)) {
        hits.push({ chapter, verse: idx + 1, text });
      }
    });

    bookData.chapters.forEach((chVerses, chIdx) => {
      const chNum = chIdx + 1;
      if (chNum === chapter) return;
      chVerses.forEach((text, vIdx) => {
        if (hits.length < 25 && normalizeText(text).includes(normQuery)) {
          hits.push({ chapter: chNum, verse: vIdx + 1, text });
        }
      });
    });

    setSearchResults(hits);
    setSearchFeedback(
      hits.length === 0
        ? `Sin coincidencias para "${q}" en ${currentBookMeta.name}. Prueba una cita como "Juan 3:16".`
        : null,
    );
  }

  function toggleVerse(verseNumber: number) {
    setSelectedVerses((prev) =>
      prev.includes(verseNumber) ? prev.filter((v) => v !== verseNumber) : [...prev, verseNumber],
    );
  }

  function applyHighlight(color: HighlightColor | null) {
    if (selectedVerses.length === 0) return;
    setHighlights((prev) => {
      const next = { ...prev };
      selectedVerses.forEach((v) => {
        const key = `${bookSlug}:${chapter}:${v}`;
        if (color === null) {
          delete next[key];
        } else {
          next[key] = color;
        }
      });
      return next;
    });
  }

  const activeVerses = useMemo(() => {
    if (!bookData) return [];
    return bookData.chapters[chapter - 1] ?? [];
  }, [bookData, chapter]);

  const formattedSharePayload = useMemo(() => {
    if (selectedVerses.length === 0 || activeVerses.length === 0) return "";
    const sorted = [...selectedVerses].sort((a, b) => a - b);
    const joinedText = sorted.map((v) => activeVerses[v - 1] ?? "").filter(Boolean).join(" ");
    const verseLabel = formatVerseSelection(sorted);
    return `"${joinedText}" — ${currentBookMeta.name} ${chapter}:${verseLabel} (RVR1960)`;
  }, [selectedVerses, activeVerses, currentBookMeta.name, chapter]);

  async function copySelectedVerses() {
    if (!formattedSharePayload) return;
    try {
      await navigator.clipboard.writeText(formattedSharePayload);
      setCopiedNotice(true);
      window.setTimeout(() => setCopiedNotice(false), 2200);
    } catch {
      setCopiedNotice(false);
    }
  }

  const whatsappShareUrl = formattedSharePayload
    ? `https://wa.me/?text=${encodeURIComponent(`${formattedSharePayload}\n\nMinisterio Gloria y Fuego`)}`
    : "#";

  const filteredBooks = useMemo(() => {
    const q = normalizeText(bookFilter);
    if (q) {
      return BIBLE_INDEX.filter(
        (b) => normalizeText(b.name).includes(q) || normalizeText(b.abbrev).includes(q) || b.slug.includes(q),
      );
    }
    return BIBLE_INDEX.filter((b) => b.testament === selectorTestament);
  }, [bookFilter, selectorTestament]);

  const t = THEME_STYLES[theme];
  const hasPrevChapter = chapter > 1 || currentBookIndex > 0;
  const hasNextChapter =
    chapter < currentBookMeta.chaptersCount ||
    (currentBookIndex >= 0 && currentBookIndex < BIBLE_INDEX.length - 1);

  return (
    <div className={`min-h-[calc(100svh-4.5rem)] transition-colors duration-300 ${t.pageBg} ${t.text}`}>
      {/* Barra de control superior fija dentro de /biblia */}
      <div className={`sticky top-[4.5rem] z-30 border-b backdrop-blur-md transition-colors duration-300 ${t.barBg} ${t.border}`}>
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-3 sm:px-6">
          {/* Selector rápido de libro y capítulo */}
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={openSelectorModal}
              className={`inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-full border px-4 text-sm font-semibold shadow-sm transition ${t.pillBg} ${t.pillText} ${t.border}`}
            >
              <BookOpen className="size-4 text-[#C88A36]" aria-hidden />
              <span>
                {currentBookMeta.name} {chapter}
              </span>
              <ChevronDown className="size-4 opacity-70" aria-hidden />
            </button>

            <span className={`hidden rounded-full px-3 py-1 text-xs font-semibold sm:inline-flex ${t.cardBg} ${t.muted}`}>
              RVR1960
            </span>
          </div>

          {/* Buscador inteligente */}
          <form onSubmit={handleSmartSearch} className="order-3 flex w-full items-center gap-1.5 lg:order-2 lg:max-w-md">
            <div className={`flex min-h-10 flex-1 items-center gap-2 rounded-full border px-3.5 ${t.inputBg} ${t.border}`}>
              <Search className={`size-4 shrink-0 ${t.muted}`} aria-hidden />
              <label htmlFor="biblia-busqueda" className="sr-only">
                Buscar cita bíblica o palabra clave
              </label>
              <input
                id="biblia-busqueda"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Ir a cita (Juan 3:16) o palabra..."
                className={`min-w-0 flex-1 bg-transparent text-xs outline-none sm:text-sm ${t.text}`}
              />
              {searchQuery && (
                <button
                  type="button"
                  aria-label="Limpiar búsqueda"
                  onClick={() => {
                    setSearchQuery("");
                    setSearchResults(null);
                    setSearchFeedback(null);
                  }}
                  className={`cursor-pointer p-1 ${t.muted}`}
                >
                  <X className="size-3.5" />
                </button>
              )}
            </div>
            <button
              type="submit"
              className="min-h-10 cursor-pointer rounded-full bg-[#4A6B5D] px-4 text-xs font-semibold text-[#FAF8F5] transition hover:bg-[#385448]"
            >
              Ir
            </button>
          </form>

          {/* Controles de tipografía y ambiente */}
          <div className="order-2 flex flex-wrap items-center gap-1.5 lg:order-3">
            <div className={`inline-flex items-center rounded-full border p-0.5 ${t.cardBg} ${t.border}`}>
              <button
                type="button"
                aria-label="Reducir tamaño de texto"
                onClick={() => setFontSize((s) => Math.max(15, s - 2))}
                className="min-h-9 min-w-9 cursor-pointer rounded-full px-2.5 text-xs font-bold transition hover:bg-[#C88A36]/15"
              >
                A-
              </button>
              <button
                type="button"
                aria-label="Aumentar tamaño de texto"
                onClick={() => setFontSize((s) => Math.min(27, s + 2))}
                className="min-h-9 min-w-9 cursor-pointer rounded-full px-2.5 text-xs font-bold transition hover:bg-[#C88A36]/15"
              >
                A+
              </button>
            </div>

            <button
              type="button"
              onClick={() => setFont((f) => (f === "serif" ? "sans" : "serif"))}
              aria-label="Alternar entre tipografía Serif y Sans"
              className={`inline-flex min-h-10 cursor-pointer items-center gap-1.5 rounded-full border px-3 text-xs font-semibold transition ${t.cardBg} ${t.border}`}
            >
              <Type className="size-3.5 text-[#C88A36]" aria-hidden />
              <span>{font === "serif" ? "Lora" : "Sans"}</span>
            </button>

            {/* Selector de ambiente: Lino / Sepia / Noche */}
            <div
              role="group"
              aria-label="Ambiente de lectura"
              className={`inline-flex items-center gap-1 rounded-full border p-1 ${t.cardBg} ${t.border}`}
            >
              <button
                type="button"
                onClick={() => setTheme("linen")}
                title="Modo Papel Lino"
                aria-label="Modo Papel Lino"
                aria-pressed={theme === "linen"}
                className={`flex size-8 cursor-pointer items-center justify-center rounded-full border transition ${
                  theme === "linen" ? "border-[#C88A36] bg-[#FAF8F5] text-[#1F2421] shadow-sm" : "border-transparent bg-[#FAF8F5]/75 text-[#525B56]"
                }`}
              >
                <Sun className="size-3.5" aria-hidden />
              </button>
              <button
                type="button"
                onClick={() => setTheme("sepia")}
                title="Modo Sepia Cálido"
                aria-label="Modo Sepia Cálido"
                aria-pressed={theme === "sepia"}
                className={`flex size-8 cursor-pointer items-center justify-center rounded-full border text-[11px] font-bold transition ${
                  theme === "sepia" ? "border-[#C88A36] bg-[#F4ECD8] text-[#3A2E21] shadow-sm" : "border-transparent bg-[#F4ECD8]/80 text-[#6D5C48]"
                }`}
              >
                S
              </button>
              <button
                type="button"
                onClick={() => setTheme("night")}
                title="Modo Noche Sereno"
                aria-label="Modo Noche Sereno"
                aria-pressed={theme === "night"}
                className={`flex size-8 cursor-pointer items-center justify-center rounded-full border transition ${
                  theme === "night" ? "border-[#C88A36] bg-[#141B24] text-[#FAF8F5] shadow-sm" : "border-transparent bg-[#141B24]/80 text-[#FAF8F5]"
                }`}
              >
                <Moon className="size-3.5" aria-hidden />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Resultados de búsqueda por palabra clave */}
      {(searchResults || searchFeedback) && (
        <div className="mx-auto max-w-3xl px-5 pt-6 sm:px-8">
          <div className={`rounded-3xl border p-5 ${t.cardBg} ${t.border}`}>
            <div className="flex items-center justify-between gap-3">
              <p className="text-xs font-semibold tracking-wider uppercase">
                Resultados en {currentBookMeta.name}
              </p>
              <button
                type="button"
                onClick={() => {
                  setSearchResults(null);
                  setSearchFeedback(null);
                }}
                className={`cursor-pointer text-xs font-semibold ${t.muted} hover:underline`}
              >
                Cerrar resultados
              </button>
            </div>

            {searchFeedback && <p className={`mt-2 text-sm ${t.muted}`}>{searchFeedback}</p>}

            {searchResults && searchResults.length > 0 && (
              <ul className="mt-3 max-h-64 space-y-2 overflow-y-auto pr-1">
                {searchResults.map((hit) => (
                  <li key={`${hit.chapter}-${hit.verse}`}>
                    <button
                      type="button"
                      onClick={() => navigateTo(bookSlug, hit.chapter, [hit.verse])}
                      className={`w-full cursor-pointer rounded-2xl border p-3 text-left transition ${t.pageBg} ${t.border} hover:border-[#C88A36]`}
                    >
                      <span className="text-xs font-bold text-[#C88A36]">
                        {currentBookMeta.name} {hit.chapter}:{hit.verse}
                      </span>
                      <p className="mt-1 line-clamp-2 text-sm">{hit.text}</p>
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      )}

      {/* Área principal de lectura */}
      <article className="mx-auto max-w-3xl px-5 py-10 pb-28 sm:px-8 sm:py-14 sm:pb-32">
        <header className="mb-8 text-center sm:mb-12">
          <p className="text-xs font-semibold tracking-[0.2em] text-[#C88A36] uppercase">
            {currentBookMeta.testament === "AT" ? "Antiguo Testamento" : "Nuevo Testamento"} · Reina Valera 1960
          </p>
          <h1 className="mt-2 font-serif text-4xl font-semibold tracking-tight sm:text-5xl">
            {currentBookMeta.name} {chapter}
          </h1>
          <p className={`mt-3 text-xs ${t.muted}`}>
            Toca cualquier versículo para subrayarlo, resaltarlo, copiarlo o compartirlo por WhatsApp.
          </p>
        </header>

        {loadingBook ? (
          <div className={`flex min-h-72 flex-col items-center justify-center gap-3 rounded-3xl border p-8 ${t.cardBg} ${t.border}`}>
            <LoaderCircle className="size-7 animate-spin text-[#C88A36]" aria-hidden />
            <p className={`text-sm ${t.muted}`}>Abriendo {currentBookMeta.name}...</p>
          </div>
        ) : loadError ? (
          <div className={`rounded-3xl border p-8 text-center ${t.cardBg} ${t.border}`}>
            <p className="text-sm">{loadError}</p>
            <button
              type="button"
              onClick={() => void loadBook(bookSlug)}
              className="mt-4 cursor-pointer rounded-full bg-[#4A6B5D] px-5 py-2.5 text-sm font-semibold text-[#FAF8F5]"
            >
              Reintentar
            </button>
          </div>
        ) : (
          <div
            className={`space-y-1.5 ${font === "serif" ? "font-serif" : "font-sans"}`}
            style={{ fontSize: `${fontSize}px`, lineHeight: 1.82 }}
          >
            {activeVerses.map((verseText, index) => {
              const verseNum = index + 1;
              const isSelected = selectedVerses.includes(verseNum);
              const highlightColor = highlights[`${bookSlug}:${chapter}:${verseNum}`];
              const highlightClass = highlightColor ? HIGHLIGHT_CLASSES[highlightColor][theme] : "";

              return (
                <p
                  key={verseNum}
                  id={`verso-${verseNum}`}
                  data-verse={verseNum}
                  onClick={() => toggleVerse(verseNum)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      toggleVerse(verseNum);
                    }
                  }}
                  aria-pressed={isSelected}
                  className={`cursor-pointer rounded-xl px-3 py-1.5 transition-colors duration-150 ${t.hoverVerse} ${highlightClass} ${
                    isSelected ? `${t.selectedBg} underline decoration-[#C88A36] decoration-2 underline-offset-[6px]` : ""
                  }`}
                >
                  <sup className={`mr-2 font-sans text-[0.65em] font-bold select-none ${t.verseNum}`}>
                    {verseNum}
                  </sup>
                  <span>{verseText}</span>
                </p>
              );
            })}
          </div>
        )}

        {/* Navegación Capítulo Anterior / Siguiente */}
        <nav
          aria-label="Navegación entre capítulos"
          className={`mt-12 flex flex-wrap items-center justify-between gap-4 border-t pt-8 ${t.border}`}
        >
          <button
            type="button"
            disabled={!hasPrevChapter}
            onClick={goPrevChapter}
            className={`inline-flex min-h-12 cursor-pointer items-center gap-2 rounded-full border px-5 text-sm font-semibold transition disabled:cursor-not-allowed disabled:opacity-40 ${t.cardBg} ${t.border} hover:border-[#C88A36]`}
          >
            <ChevronLeft className="size-4" aria-hidden />
            Capítulo Anterior
          </button>

          <button
            type="button"
            onClick={openSelectorModal}
            className={`cursor-pointer text-xs font-semibold ${t.muted} hover:underline`}
          >
            {currentBookMeta.name} · Cap. {chapter} de {currentBookMeta.chaptersCount}
          </button>

          <button
            type="button"
            disabled={!hasNextChapter}
            onClick={goNextChapter}
            className="inline-flex min-h-12 cursor-pointer items-center gap-2 rounded-full bg-[#4A6B5D] px-6 text-sm font-semibold text-[#FAF8F5] transition hover:bg-[#385448] disabled:cursor-not-allowed disabled:opacity-40"
          >
            Capítulo Siguiente
            <ChevronRight className="size-4" aria-hidden />
          </button>
        </nav>
      </article>

      {/* Modal Selector en 3 pasos: Testamento -> Libro -> Capítulo */}
      {selectorOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Seleccionar libro y capítulo de la Biblia"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#141B24]/60 p-4 backdrop-blur-sm"
          onClick={() => setSelectorOpen(false)}
        >
          <div
            className={`relative flex max-h-[85vh] w-full max-w-2xl flex-col overflow-hidden rounded-3xl border shadow-[0_25px_60px_-15px_rgba(27,54,93,0.4)] ${t.modalBg} ${t.border} ${t.text}`}
            onClick={(e) => e.stopPropagation()}
          >
            <div className={`flex items-center justify-between gap-3 border-b px-6 py-4 ${t.border}`}>
              <div className="flex items-center gap-2">
                {selectorStep === "chapters" && (
                  <button
                    type="button"
                    onClick={() => setSelectorStep("books")}
                    aria-label="Volver a libros"
                    className={`flex size-9 cursor-pointer items-center justify-center rounded-full ${t.cardBg}`}
                  >
                    <ArrowLeft className="size-4" />
                  </button>
                )}
                <div>
                  <p className="text-[11px] font-semibold tracking-wider text-[#C88A36] uppercase">
                    {selectorStep === "books" ? "Paso 1 y 2 · Testamento y Libro" : "Paso 3 · Elige el capítulo"}
                  </p>
                  <h2 className="font-serif text-xl font-semibold">
                    {selectorStep === "books" ? "Explorar la Biblia RVR1960" : selectorBook.name}
                  </h2>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setSelectorOpen(false)}
                aria-label="Cerrar selector"
                className={`flex size-10 cursor-pointer items-center justify-center rounded-full ${t.cardBg}`}
              >
                <X className="size-5" />
              </button>
            </div>

            {selectorStep === "books" ? (
              <div className="flex flex-1 flex-col overflow-hidden p-5 sm:p-6">
                {/* Paso 1: Antiguo / Nuevo Testamento + buscador de libro */}
                <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                  <div className={`inline-flex rounded-full p-1 ${t.cardBg}`}>
                    <button
                      type="button"
                      onClick={() => {
                        setSelectorTestament("AT");
                        setBookFilter("");
                      }}
                      className={`min-h-10 cursor-pointer rounded-full px-4 text-xs font-semibold transition ${
                        selectorTestament === "AT" && !bookFilter
                          ? "bg-[#1B365D] text-[#FAF8F5]"
                          : t.muted
                      }`}
                    >
                      Antiguo Testamento (39)
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setSelectorTestament("NT");
                        setBookFilter("");
                      }}
                      className={`min-h-10 cursor-pointer rounded-full px-4 text-xs font-semibold transition ${
                        selectorTestament === "NT" && !bookFilter
                          ? "bg-[#1B365D] text-[#FAF8F5]"
                          : t.muted
                      }`}
                    >
                      Nuevo Testamento (27)
                    </button>
                  </div>

                  <div className={`flex min-h-10 items-center gap-2 rounded-full border px-3.5 ${t.inputBg} ${t.border}`}>
                    <Search className={`size-4 ${t.muted}`} aria-hidden />
                    <input
                      value={bookFilter}
                      onChange={(e) => setBookFilter(e.target.value)}
                      placeholder="Buscar libro..."
                      className="w-full bg-transparent text-sm outline-none sm:w-44"
                    />
                  </div>
                </div>

                {/* Paso 2: Grid de libros */}
                <div className="mt-5 grid flex-1 grid-cols-2 gap-2.5 overflow-y-auto pr-1 sm:grid-cols-3">
                  {filteredBooks.map((item) => {
                    const isCurrent = item.slug === bookSlug;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => {
                          setSelectorBook(item);
                          setSelectorStep("chapters");
                        }}
                        className={`flex min-h-12 cursor-pointer items-center justify-between rounded-2xl border px-3.5 py-2.5 text-left transition ${
                          isCurrent
                            ? "border-[#C88A36] bg-[#C88A36]/15 font-semibold"
                            : `${t.cardBg} ${t.border} hover:border-[#4A6B5D]`
                        }`}
                      >
                        <span className="truncate text-sm font-medium">{item.name}</span>
                        <span className={`ml-2 shrink-0 text-[11px] ${t.muted}`}>{item.chaptersCount}</span>
                      </button>
                    );
                  })}
                  {filteredBooks.length === 0 && (
                    <p className={`col-span-full py-8 text-center text-sm ${t.muted}`}>
                      No encontramos ningún libro con “{bookFilter}”.
                    </p>
                  )}
                </div>
              </div>
            ) : (
              /* Paso 3: Grid de capítulos */
              <div className="flex-1 overflow-y-auto p-5 sm:p-6">
                <div className="grid grid-cols-5 gap-2.5 sm:grid-cols-8">
                  {Array.from({ length: selectorBook.chaptersCount }, (_, idx) => idx + 1).map((chNum) => {
                    const active = selectorBook.slug === bookSlug && chNum === chapter;
                    return (
                      <button
                        key={chNum}
                        type="button"
                        onClick={() => {
                          navigateTo(selectorBook.slug, chNum);
                          setSelectorOpen(false);
                        }}
                        className={`flex min-h-11 cursor-pointer items-center justify-center rounded-2xl border text-sm font-semibold transition ${
                          active
                            ? "border-[#1B365D] bg-[#1B365D] text-[#FAF8F5]"
                            : `${t.cardBg} ${t.border} hover:border-[#C88A36]`
                        }`}
                      >
                        {chNum}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Barra flotante inferior al seleccionar uno o varios versículos */}
      {selectedVerses.length > 0 && (
        <div
          role="region"
          aria-label="Acciones para versículos seleccionados"
          className="fixed bottom-4 left-1/2 z-40 w-[calc(100%-1.5rem)] max-w-2xl -translate-x-1/2 rounded-3xl border border-[#FAF8F5]/25 bg-[#1B365D]/95 p-3 text-[#FAF8F5] shadow-[0_20px_50px_-10px_rgba(20,27,36,0.55)] backdrop-blur-md sm:rounded-full sm:px-5 sm:py-2.5"
        >
          <div className="flex flex-wrap items-center justify-between gap-2.5">
            <div className="flex items-center gap-2">
              <span className="rounded-full bg-[#FAF8F5]/12 px-3 py-1 text-xs font-semibold text-[#C88A36]">
                {currentBookMeta.abbrev} {chapter}:{formatVerseSelection(selectedVerses)}
              </span>

              {/* Colores pastel de resaltado */}
              <div className="flex items-center gap-1.5" role="group" aria-label="Resaltar con color">
                <button
                  type="button"
                  title="Amarillo Luz"
                  aria-label="Resaltar con Amarillo Luz"
                  onClick={() => applyHighlight("light-yellow")}
                  className="size-7 cursor-pointer rounded-full border-2 border-[#FAF8F5]/60 bg-[#FEF08A] transition hover:scale-110"
                />
                <button
                  type="button"
                  title="Verde Paz"
                  aria-label="Resaltar con Verde Paz"
                  onClick={() => applyHighlight("peace-green")}
                  className="size-7 cursor-pointer rounded-full border-2 border-[#FAF8F5]/60 bg-[#C7E6D5] transition hover:scale-110"
                />
                <button
                  type="button"
                  title="Azul Cielo"
                  aria-label="Resaltar con Azul Cielo"
                  onClick={() => applyHighlight("sky-blue")}
                  className="size-7 cursor-pointer rounded-full border-2 border-[#FAF8F5]/60 bg-[#C7DCF0] transition hover:scale-110"
                />
                <button
                  type="button"
                  title="Quitar resaltado"
                  aria-label="Quitar resaltado"
                  onClick={() => applyHighlight(null)}
                  className="flex size-7 cursor-pointer items-center justify-center rounded-full border border-[#FAF8F5]/30 bg-[#FAF8F5]/10 text-[#FAF8F5] transition hover:bg-[#FAF8F5]/20"
                >
                  <Eraser className="size-3.5" aria-hidden />
                </button>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={copySelectedVerses}
                className={`inline-flex min-h-9 cursor-pointer items-center gap-1.5 rounded-full px-3.5 text-xs font-semibold transition ${
                  copiedNotice
                    ? "bg-[#4A6B5D] text-[#FAF8F5]"
                    : "bg-[#FAF8F5]/14 text-[#FAF8F5] hover:bg-[#FAF8F5]/24"
                }`}
              >
                {copiedNotice ? <Check className="size-3.5" aria-hidden /> : <Copy className="size-3.5" aria-hidden />}
                <span>{copiedNotice ? "Copiado" : "Copiar"}</span>
              </button>

              <a
                href={whatsappShareUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-9 items-center gap-1.5 rounded-full bg-[#C88A36] px-3.5 text-xs font-semibold text-[#FAF8F5] transition hover:bg-[#B07628]"
              >
                <Share2 className="size-3.5" aria-hidden />
                <span>WhatsApp</span>
              </a>

              <button
                type="button"
                aria-label="Deseleccionar versículos"
                onClick={() => setSelectedVerses([])}
                className="flex size-9 cursor-pointer items-center justify-center rounded-full text-[#FAF8F5]/75 transition hover:bg-[#FAF8F5]/15 hover:text-[#FAF8F5]"
              >
                <X className="size-4" />
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
