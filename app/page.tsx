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
    image: "/timeline/1.jpeg",
    message:
      "2020 - 2022: Bolsista de Iniciação Científica no Laboratório de Reuso das Águas",
  },
  {
    image: "/timeline/2.jpeg",
  },
  {
    image: "/timeline/3.jpeg",
    message: "Trote atrasado pós pandemia em 2022",
  },
  {
    image: "/timeline/4.jpeg",
    message:
      "Primeira visita técnica em estação de tratamento de água e esgoto em Jurerê Internacional com 10ª Semana Acadêmica de Engenharia Sanitária e Ambiental (o qual fui membro da comissão organizadora)",
  },
  {
    image: "/timeline/5.jpeg",
  },
  {
    image: "/timeline/6.jpeg",
    message:
      "Visita técnica em um CGH em Nova Trento com 11ª Semana Acadêmica de Engenharia Sanitária e Ambiental.",
  },
  {
    image: "/timeline/7.jpeg",
    message: "Aterro Sanitário da Veolia em Biguaçu.",
  },
  {
    image: "/timeline/8.jpeg",
    message: "Estação de Tratamento de Água da CASAN na Lagoa do Peri.",
  },
  {
    image: "/timeline/9.jpeg",
  },
  {
    image: "/timeline/10.jpeg",
    message: "Medindo a velocidade do Rio do Meio na UFSC.",
  },
  {
    image: "/timeline/11.jpeg",
  },
  {
    image: "/timeline/12.jpeg",
    message: "Na gigante Usina Hidroelétrica de Itaipu e Cataratas do Iguaçu.",
  },
  {
    image: "/timeline/13.jpeg",
  },
  {
    image: "/timeline/14.jpeg",
  },
  {
    image: "/timeline/15.jpeg",
  },
  {
    image: "/timeline/16.jpeg",
    message: "Nas Estações de Tratamento de Água em Jaraguá do Sul e Pomerode.",
  },
  {
    image: "/timeline/17.jpeg",
    message: "Centro de Triagem e composteira da CONCAP.",
  },
  {
    image: "/timeline/18.jpeg",
  },
  {
    image: "/timeline/19.jpeg",
    message: "Estação de Tratamento de Esgoto da Lagoa da Conceição",
  },
  {
    image: "/timeline/20.jpeg",
  },
  {
    image: "/timeline/21.jpeg",
    message: "Estação de Tratamento de Efluentes Industriais em Brusque.",
  },
  {
    image: "/timeline/22.jpeg",
  },
  {
    image: "/timeline/23.jpeg",
    message:
      "Trilha misteriosa para coletar amostras pro TCC do meu amigo Carlos.",
  },
  {
    image: "/timeline/24.jpeg",
  },
  {
    image: "/timeline/25.jpeg",
    message: "Desenvolvimento do meu TCC com a minha estagiária de 2h.",
  },
  {
    image: "/timeline/26.jpeg",
  },
  {
    image: "/timeline/27.jpeg",
  },
  {
    image: "/timeline/28.jpeg",
    message:
      "Visita técnica na maior Estação de Tratamento de Esgoto de Santa Catarina e na Unidade de Recuperação Energética em Joinville.",
  },
  {
    image: "/timeline/29.jpeg",
  },
  {
    image: "/timeline/30.jpeg",
    message: "Apresentação do meu TCC.",
  },
  {
    image: "/timeline/31.jpeg",
  },
  {
    image: "/timeline/32.jpeg",
    message: "Ensaio de fotos com a turma 2020.1",
  },
  {
    image: "/timeline/33.jpeg",
    message:
      "Nem só de estudos vive uma universitária. Amigos que compartilharam e viveram este momento comigo.",
  },
  {
    image: "/timeline/34.jpeg",
  },
  {
    image: "/timeline/35.jpeg",
  },
  {
    image: "/timeline/36.jpeg",
  },
  {
    image: "/timeline/37.jpeg",
  },
  {
    image: "/timeline/38.jpeg",
  },
  {
    image: "/timeline/39.jpeg",
  },
  {
    image: "/timeline/40.jpeg",
  },
  {
    image: "/timeline/41.jpeg",
  },
  {
    image: "/timeline/42.jpeg",
  },
  {
    image: "/timeline/43.jpeg",
    message: "Eu e o mais lindo e fofinho de todos.",
  },
];

const carouselSlides = Array.from(
  { length: memorySlides.length },
  (_, index) => ({
    ...memorySlides[index % memorySlides.length],
    carouselId: `${memorySlides[index % memorySlides.length].image}-${index}`,
  }),
);

export default function Home() {
  return (
    <main className="min-h-screen bg-background text-foreground">
      <div className="mx-auto flex w-full max-w-7xl flex-col gap-8 px-4 pb-6 pt-6 sm:px-6 lg:px-10 lg:py-8">
        <Header />

        <section className="flex flex-col gap-3 px-1 pt-2">
          <h1 className="max-w-5xl font-heading text-3xl leading-[0.95] font-bold text-primary sm:text-5xl lg:text-5xl">
            Um pouco da minha jornada nesses anos na Graduação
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
              <div className="relative overflow-hidden rounded-xl bg-muted shadow-sm">
                <Image
                  src={slide.image}
                  alt={slide?.message || "Foto da Laura"}
                  className="h-120 w-full object-cover transition-transform duration-300 md:h-128 xl:h-144"
                  width={1200}
                  height={800}
                />
                {slide.message && (
                  <p className="absolute bottom-3 left-3 max-w-[calc(100%-1.5rem)] font-serif whitespace-normal wrap-break-word rounded-md bg-background/90 px-3 py-2 text-left text-lg font-medium leading-snug text-foreground shadow-sm backdrop-blur sm:bottom-4 sm:left-4 sm:max-w-[calc(100%-2rem)]">
                    {slide.message}
                  </p>
                )}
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
