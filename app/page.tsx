import { Header } from "@/components/header";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import Image from "next/image";

const memorySlides = [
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

const carouselSlides = Array.from({ length: 8 }, (_, index) => ({
  ...memorySlides[index % memorySlides.length],
  carouselId: `${memorySlides[index % memorySlides.length].id}-${index}`,
}));

export default function Home() {
  return (
    <main className="min-h-screen bg-background text-foreground">
      <div className="mx-auto flex w-full max-w-7xl flex-col gap-8 px-4 pb-6 pt-6 sm:px-6 lg:px-10 lg:pb-16 lg:pt-8">
        <Header />

        <section className="flex flex-col gap-3 px-1 pt-2">
          <h1 className="max-w-5xl font-heading text-3xl leading-[0.95] font-bold text-primary sm:text-5xl lg:text-5xl">
            Uma sequencia de fotos para contar, de forma simples, a jornada da
            Laura.
          </h1>
        </section>
      </div>

      <Carousel
        opts={{ align: "start", loop: true, dragFree: true }}
        className="mx-auto w-full px-4 pb-12 sm:px-6 lg:px-10"
      >
        <CarouselContent className="-ml-3 sm:-ml-4">
          {carouselSlides.map((slide) => (
            <CarouselItem
              key={slide.carouselId}
              className="basis-full pl-3 sm:pl-4 md:basis-1/3 2xl:basis-1/4"
            >
              <div className="group relative overflow-hidden rounded-xl bg-muted shadow-sm">
                <Image
                  src={slide.image}
                  alt={slide.alt}
                  className="h-120 w-full object-cover transition-transform duration-300 group-hover:scale-105 md:h-128 xl:h-144"
                  width={1200}
                  height={800}
                />
                <p className="absolute bottom-3 left-3 max-w-[calc(100%-1.5rem)] font-serif whitespace-normal wrap-break-word rounded-md bg-background/90 px-3 py-2 text-left text-lg font-medium leading-snug text-foreground shadow-sm backdrop-blur sm:bottom-4 sm:left-4 sm:max-w-[calc(100%-2rem)]">
                  {slide.message}
                </p>
              </div>
            </CarouselItem>
          ))}
        </CarouselContent>
        <div className="relative mt-12 flex items-center justify-center">
          <CarouselPrevious
            variant={"secondary"}
            className="relative size-14 cursor-pointer rounded-full text-white [&_svg]:size-5!"
            size={"icon-lg"}
          />
          <CarouselNext
            variant={"secondary"}
            className="relative size-14 cursor-pointer rounded-full text-white [&_svg]:size-5!"
            size={"icon-lg"}
          />
        </div>
      </Carousel>
    </main>
  );
}
