import { BibleReader } from "@/components/bible/BibleReader";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Biblia Reina Valera 1960",
  description:
    "Lee los 66 libros de la Biblia Reina Valera 1960 con ambientes Papel Lino, Sepia y Noche Sereno, buscador de citas y resaltado de versículos.",
  path: "/biblia",
});

export default function BibliaPage() {
  return <BibleReader />;
}
