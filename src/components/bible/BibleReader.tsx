"use client";
// Componente principal del lector bíblico RVR1960.
// Orquesta estado, carga de libros, navegación y búsqueda inteligente.
// Consume: BibleControlBar, BibleSelectorModal, BibleVerseBar, bible-types, bible-utils.

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, LoaderCircle } from "lucide-react";
import { BIBLE_INDEX, type BibleBookIndex, type Testament } from "@/data/biblia-index";
import { BibleControlBar } from "./BibleControlBar";
import { BibleSelectorModal } from "./BibleSelectorModal";
import { BibleVerseBar } from "./BibleVerseBar";
import {
  HIGHLIGHT_CLASSES,
  STORAGE_HIGHLIGHTS_KEY,
  STORAGE_PREFS_KEY,
  THEME_STYLES,
  type BibleBookData,
  type HighlightColor,
  type ReadingFont,
  type ReadingTheme,
  type SearchHit,
  type SelectorStep,
} from "./bible-types";
import { formatVerseSelection, normalizeText, parseReferenceQuery } from "./bible-utils";

export function BibleReader() {
  const [bookSlug, setBookSlug] = useState("genesis");
  const [chapter, setChapter] = useState(1);
  const [bookData, setBookData] = useState<BibleBookData | null>(null);
  const [loadingBook, setLoadingBook] = useState(true);
  const [loadError, setLoadError] = useState<string | null>(null);

  const [theme, setTheme] = useState<ReadingTheme>("linen");
  const [font, setFont] = useState<ReadingFont>("serif");
  const [fontSize, setFontSize] = useState(19);

  const [selectorOpen, setSelectorOpen] = useState(false);
  const [selectorTestament, setSelectorTestament] = useState<Testament>("AT");
  const [selectorStep, setSelectorStep] = useState<SelectorStep>("books");
  const [selectorBook, setSelectorBook] = useState<BibleBookIndex>(BIBLE_INDEX[0]);
  const [bookFilter, setBookFilter] = useState("");

  const [searchQuery, setSearchQuery] = useState("");
  const [searchResults, setSearchResults] = useState<SearchHit[] | null>(null);
  const [searchFeedback, setSearchFeedback] = useState<string | null>(null);

  const [selectedVerses, setSelectedVerses] = useState<number[]>([]);
  const [highlights, setHighlights] = useState<Record<string, HighlightColor>>({});
  const [copiedNotice, setCopiedNotice] = useState(false);

  const pendingScrollVerseRef = useRef<number | null>(null);
  const cacheRef = useRef<Map<string, BibleBookData>>(new Map());
  const hydratedRef = useRef(false);

  // Restaurar preferencias y resaltados guardados en localStorage
  useEffect(() => {
    try {
      const savedPrefs = window.localStorage.getItem(STORAGE_PREFS_KEY);
      if (savedPrefs) {
        const parsed = JSON.parse(savedPrefs) as {
          bookSlug?: string; chapter?: number;
          theme?: ReadingTheme; font?: ReadingFont; fontSize?: number;
        };
        if (parsed.bookSlug && BIBLE_INDEX.some((b) => b.slug === parsed.bookSlug)) setBookSlug(parsed.bookSlug);
        if (typeof parsed.chapter === "number" && parsed.chapter >= 1) setChapter(parsed.chapter);
        if (parsed.theme && ["linen", "sepia", "night"].includes(parsed.theme)) setTheme(parsed.theme);
        if (parsed.font && ["serif", "sans"].includes(parsed.font)) setFont(parsed.font);
        if (typeof parsed.fontSize === "number" && parsed.fontSize >= 15 && parsed.fontSize <= 28) setFontSize(parsed.fontSize);
      }
      const savedHighlights = window.localStorage.getItem(STORAGE_HIGHLIGHTS_KEY);
      if (savedHighlights) setHighlights(JSON.parse(savedHighlights) as Record<string, HighlightColor>);
    } catch { /* ignore storage errors */ } finally {
      hydratedRef.current = true;
    }
  }, []);

  // Abrir pasaje citado si llega ?ref= en la URL (desde tarjetas de prédicas o enseñanzas)
  useEffect(() => {
    const reference = new URLSearchParams(window.location.search).get("ref");
    if (!reference) return;
    const parsed = parseReferenceQuery(reference);
    if (!parsed) return;
    setBookSlug(parsed.book.slug);
    setChapter(parsed.chapter);
    setSelectedVerses(parsed.verses);
    if (parsed.verses.length > 0) pendingScrollVerseRef.current = parsed.verses[0];
  }, []);

  useEffect(() => {
    if (!hydratedRef.current) return;
    try { window.localStorage.setItem(STORAGE_PREFS_KEY, JSON.stringify({ bookSlug, chapter, theme, font, fontSize })); }
    catch { /* ignore */ }
  }, [bookSlug, chapter, theme, font, fontSize]);

  useEffect(() => {
    if (!hydratedRef.current) return;
    try { window.localStorage.setItem(STORAGE_HIGHLIGHTS_KEY, JSON.stringify(highlights)); }
    catch { /* ignore */ }
  }, [highlights]);

  const currentBookIndex = useMemo(() => BIBLE_INDEX.findIndex((b) => b.slug === bookSlug), [bookSlug]);
  const currentBookMeta = BIBLE_INDEX[currentBookIndex] ?? BIBLE_INDEX[0];

  const loadBook = useCallback(async (slug: string) => {
    const cached = cacheRef.current.get(slug);
    if (cached) { setBookData(cached); setLoadingBook(false); setLoadError(null); return cached; }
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
    } finally { setLoadingBook(false); }
  }, []);

  useEffect(() => { void loadBook(bookSlug); }, [bookSlug, loadBook]);

  // Scroll al versículo objetivo tras cargar el libro
  useEffect(() => {
    if (!bookData || loadingBook) return;
    const targetVerse = pendingScrollVerseRef.current;
    if (!targetVerse) return;
    pendingScrollVerseRef.current = null;
    window.requestAnimationFrame(() => {
      document.getElementById(`verso-${targetVerse}`)?.scrollIntoView({ behavior: "smooth", block: "center" });
    });
  }, [bookData, chapter, loadingBook]);

  useEffect(() => {
    if (!selectorOpen) return;
    function onKeyDown(e: KeyboardEvent) { if (e.key === "Escape") setSelectorOpen(false); }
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
    if (highlightVerses.length > 0) pendingScrollVerseRef.current = highlightVerses[0];
    else window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function goPrevChapter() {
    if (chapter > 1) { navigateTo(bookSlug, chapter - 1); return; }
    if (currentBookIndex > 0) {
      const prev = BIBLE_INDEX[currentBookIndex - 1];
      navigateTo(prev.slug, prev.chaptersCount);
    }
  }

  function goNextChapter() {
    if (chapter < currentBookMeta.chaptersCount) { navigateTo(bookSlug, chapter + 1); return; }
    if (currentBookIndex >= 0 && currentBookIndex < BIBLE_INDEX.length - 1) {
      navigateTo(BIBLE_INDEX[currentBookIndex + 1].slug, 1);
    }
  }

  function openSelectorModal() {
    setSelectorTestament(currentBookMeta.testament);
    setSelectorBook(currentBookMeta);
    setSelectorStep("books");
    setBookFilter("");
    setSelectorOpen(true);
  }

  function handleSmartSearch(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const q = searchQuery.trim();
    if (!q) { setSearchResults(null); setSearchFeedback(null); return; }
    const parsed = parseReferenceQuery(q);
    if (parsed) { navigateTo(parsed.book.slug, parsed.chapter, parsed.verses); return; }
    if (!bookData) return;
    const normQuery = normalizeText(q);
    if (normQuery.length < 2) { setSearchFeedback("Escribe al menos 2 letras para buscar en este libro."); return; }
    const hits: SearchHit[] = [];
    const currentVerses = bookData.chapters[chapter - 1] ?? [];
    currentVerses.forEach((text, idx) => {
      if (normalizeText(text).includes(normQuery)) hits.push({ chapter, verse: idx + 1, text });
    });
    bookData.chapters.forEach((chVerses, chIdx) => {
      const chNum = chIdx + 1;
      if (chNum === chapter) return;
      chVerses.forEach((text, vIdx) => {
        if (hits.length < 25 && normalizeText(text).includes(normQuery)) hits.push({ chapter: chNum, verse: vIdx + 1, text });
      });
    });
    setSearchResults(hits);
    setSearchFeedback(hits.length === 0
      ? `Sin coincidencias para "${q}" en ${currentBookMeta.name}. Prueba una cita como "Juan 3:16".`
      : null);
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
        if (color === null) delete next[key];
        else next[key] = color;
      });
      return next;
    });
  }

  const activeVerses = useMemo(() => bookData?.chapters[chapter - 1] ?? [], [bookData, chapter]);

  const formattedSharePayload = useMemo(() => {
    if (selectedVerses.length === 0 || activeVerses.length === 0) return "";
    const sorted = [...selectedVerses].sort((a, b) => a - b);
    const joinedText = sorted.map((v) => activeVerses[v - 1] ?? "").filter(Boolean).join(" ");
    return `"${joinedText}" — ${currentBookMeta.name} ${chapter}:${formatVerseSelection(sorted)} (RVR1960)`;
  }, [selectedVerses, activeVerses, currentBookMeta.name, chapter]);

  async function copySelectedVerses() {
    if (!formattedSharePayload) return;
    try {
      await navigator.clipboard.writeText(formattedSharePayload);
      setCopiedNotice(true);
      window.setTimeout(() => setCopiedNotice(false), 2200);
    } catch { setCopiedNotice(false); }
  }

  const whatsappShareUrl = formattedSharePayload
    ? `https://wa.me/?text=${encodeURIComponent(`${formattedSharePayload}\n\nMinisterio Gloria y Fuego`)}`
    : "#";

  const filteredBooks = useMemo(() => {
    const q = normalizeText(bookFilter);
    if (q) return BIBLE_INDEX.filter((b) => normalizeText(b.name).includes(q) || normalizeText(b.abbrev).includes(q) || b.slug.includes(q));
    return BIBLE_INDEX.filter((b) => b.testament === selectorTestament);
  }, [bookFilter, selectorTestament]);

  const t = THEME_STYLES[theme];
  const hasPrevChapter = chapter > 1 || currentBookIndex > 0;
  const hasNextChapter =
    chapter < currentBookMeta.chaptersCount ||
    (currentBookIndex >= 0 && currentBookIndex < BIBLE_INDEX.length - 1);

  return (
    <div className={`min-h-[calc(100svh-4.5rem)] transition-colors duration-300 ${t.pageBg} ${t.text}`}>
      <BibleControlBar
        currentBookMeta={currentBookMeta}
        chapter={chapter}
        theme={theme}
        font={font}
        t={t}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        onSearchSubmit={handleSmartSearch}
        onSearchClear={() => { setSearchQuery(""); setSearchResults(null); setSearchFeedback(null); }}
        onOpenSelector={openSelectorModal}
        onFontSizeDecrease={() => setFontSize((s) => Math.max(15, s - 2))}
        onFontSizeIncrease={() => setFontSize((s) => Math.min(27, s + 2))}
        onFontToggle={() => setFont((f) => (f === "serif" ? "sans" : "serif"))}
        onThemeChange={setTheme}
      />

      {/* Panel de resultados de búsqueda por palabra clave */}
      {(searchResults || searchFeedback) && (
        <div className="mx-auto max-w-3xl px-5 pt-6 sm:px-8">
          <div className={`rounded-3xl border p-5 ${t.cardBg} ${t.border}`}>
            <div className="flex items-center justify-between gap-3">
              <p className="text-xs font-semibold tracking-wider uppercase">
                Resultados en {currentBookMeta.name}
              </p>
              <button
                type="button"
                onClick={() => { setSearchResults(null); setSearchFeedback(null); }}
                className={`-my-2 inline-flex min-h-11 cursor-pointer items-center text-xs font-semibold ${t.muted} hover:underline`}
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

      {/* Área de lectura principal */}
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
                  onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); toggleVerse(verseNum); } }}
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

        {/* Navegación entre capítulos */}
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
            className={`-my-2 inline-flex min-h-11 cursor-pointer items-center text-xs font-semibold ${t.muted} hover:underline`}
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

      <BibleSelectorModal
        open={selectorOpen}
        onClose={() => setSelectorOpen(false)}
        step={selectorStep}
        onStepChange={setSelectorStep}
        testament={selectorTestament}
        onTestamentChange={setSelectorTestament}
        selectedBook={selectorBook}
        onSelectBook={setSelectorBook}
        bookFilter={bookFilter}
        onBookFilterChange={setBookFilter}
        filteredBooks={filteredBooks}
        currentBookSlug={bookSlug}
        currentChapter={chapter}
        t={t}
        onNavigate={navigateTo}
      />

      <BibleVerseBar
        selectedVerses={selectedVerses}
        currentBookMeta={currentBookMeta}
        chapter={chapter}
        formattedSharePayload={formattedSharePayload}
        whatsappShareUrl={whatsappShareUrl}
        copiedNotice={copiedNotice}
        onCopy={copySelectedVerses}
        onHighlight={applyHighlight}
        onClear={() => setSelectedVerses([])}
      />
    </div>
  );
}
