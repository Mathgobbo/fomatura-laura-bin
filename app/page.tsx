import { Header } from "@/components/header";
import { PhotoCarousel, type MemorySlide } from "@/components/photo-carousel";

const memorySlides: MemorySlide[] = [
  {
    id: "first-semesters",
    image: "/memory-slide-1.svg",
    alt: "Composicao abstrata em tons suaves de azul representando o inicio da graduacao.",
    message: "O comeco de tudo, com curiosidade e coragem para aprender.",
  },
  {
    id: "shared-journey",
    image: "/memory-slide-2.svg",
    alt: "Composicao abstrata com formas organicas em azul e creme representando a trajetoria academica.",
    message:
      "Entre aulas, projetos e amizades, a graduacao virou memoria viva.",
  },
  {
    id: "celebration",
    image: "/memory-slide-3.svg",
    alt: "Composicao abstrata luminosa em tons claros representando a celebracao da formatura.",
    message: "Agora a celebracao marca o fim de um ciclo e o inicio de outro.",
  },
];

export default function Home() {
  return (
    <main className="min-h-screen bg-background text-foreground">
      <div className="mx-auto flex w-full max-w-7xl flex-col gap-8 px-4 pb-12 pt-6 sm:px-6 lg:px-10 lg:pb-16 lg:pt-8">
        <Header />

        <section className="flex flex-col gap-3 px-1 pt-2">
          <p className="font-mono text-xs font-semibold uppercase tracking-[0.24em] text-secondary">
            Memorias da graduacao
          </p>
          <h1 className="max-w-5xl font-heading text-4xl leading-[0.95] font-bold text-primary sm:text-5xl lg:text-6xl">
            Uma sequencia de fotos para contar, de forma simples, a jornada da
            Laura.
          </h1>
        </section>

        <PhotoCarousel slides={memorySlides} />
      </div>
    </main>
  );
}
