import fs from "node:fs";
import path from "node:path";
import type { FeatureCollection, Geometry } from "geojson";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Header } from "@/components/header";
import { ConservationMapLoader } from "@/components/unidades-de-conservacao/conservation-map-loader";
import { ArrowLeft } from "lucide-react";

type ConservationProperties = {
  id?: number;
  nome?: string;
  administra?: string;
  tipo_unida?: string;
  superficie?: string;
  grupo_prot?: string;
};

type ConservationCollection = FeatureCollection<
  Geometry,
  ConservationProperties
>;
type UnitContent = {
  paragraphs: string[];
  reference?: {
    label: string;
    href: string;
  };
};
type UnitImage = {
  alt: string;
  src: string;
};

const unitContentById: Record<string, UnitContent> = {
  "100": {
    paragraphs: [
      "O Parque Natural Municipal do Manguezal do Itacorubi - Fritz Muller foi criado em 2002 e readequado pelo Decreto n° 24.171/2022.",
      "Tem como objetivo proteger as areas de manguezal, restinga e vegetação em regeneração, essenciais para a biodiversidade costeira.",
      "Também funciona como um berçario da vida marinha, abrigando diversas espécies de peixes, crustáceos, aves e outros animais.",
      "Além disso, tem papel fundamental na proteção contra enchentes, filtragem da água e equilíbrio ambiental urbano.",
    ],
  },
  "112": {
    paragraphs: [
      "A Área de Preservação Ambiental da Baleia Franca é a única Unidade de Conservação das selecionadas que não pertence exclusivamente a Florianópolis, se estendendo a todo o litoral sul catarinense.",
      "Foi criada em 2000 e tem como principal objetivo proteger a baleia-franca-austral, que utiliza a região para reprodução, parto e amamentação entre os meses de inverno.",
    ],
    reference: {
      label:
        "Área de Proteção Ambiental da Baleia Franca - Instituto Chico Mendes de Conservação da Biodiversidade",
      href: "https://share.google/UUnxA7GJ39aw2LxB3",
    },
  },
  "114": {
    paragraphs: [
      "O Monumento Natural Municipal da Ilha do Campeche é uma Unidade de Conservação criada pelo Decreto Municipal n° 28.488/2025.",
      "Tem como objetivo preservar a biodiversidade, o patrimônio arqueológico e a paisagem natural da ilha.",
      "A ilha protege um dos locais mais importantes do Brasil em termos históricos, com grande concentração de gravuras rupestres e oficinas liticas.",
    ],
  },
};

const unitImageById: Record<string, UnitImage> = {
  "100": {
    alt: "Manguezal do Itacorubi",
    src: "/ucs/manguezal-itacorubi/manguezal-do-itacorubi-pmf-1.webp",
  },
  "112": {
    alt: "Baleia Franca",
    src: "/ucs/baleia-franca/thumbnail.webp",
  },
  "114": {
    alt: "Ilha do Campeche",
    src: "/ucs/ilha-campeche/thumbnail.webp",
  },
};

const geoJsonPath = path.join(
  process.cwd(),
  "public/ucs/UC-formatura-completo.geojson",
);

function getConservationUnits() {
  const file = fs.readFileSync(geoJsonPath, "utf8");
  const collection = JSON.parse(file) as ConservationCollection;
  return collection.features;
}

function getConservationUnit(uc: string) {
  return getConservationUnits().find(
    (feature) => String(feature.properties?.id) === uc,
  );
}

export function generateStaticParams() {
  return getConservationUnits()
    .map((feature) => feature.properties?.id)
    .filter((id): id is number => typeof id === "number")
    .map((id) => ({ uc: String(id) }));
}

export default async function UnidadeDeConservacao({
  params,
}: {
  params: Promise<{ uc: string }>;
}) {
  const { uc } = await params;
  const unit = getConservationUnit(uc);

  if (!unit) notFound();

  const properties = unit.properties;
  const content = unitContentById[uc];
  const unitImage = unitImageById[uc];

  return (
    <main className="min-h-screen bg-background text-foreground">
      <div className="mx-auto flex w-full max-w-7xl flex-col gap-8 px-4 pb-6 pt-6 sm:px-6 lg:px-10 lg:pb-16 lg:pt-8">
        <Header />

        <section className="flex flex-col gap-5 px-1 pt-2">
          <Link
            href="/unidades-de-conservacao"
            className="w-fit text-sm font-semibold text-primary hover:underline"
          >
            <ArrowLeft className="mr-1 inline-block h-4 w-4" />
            Voltar para o mapa
          </Link>

          <div className="flex flex-col gap-3">
            <span className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-secondary">
              Unidade de conservação
            </span>
            <h1 className="max-w-5xl font-heading text-3xl leading-[0.95] font-bold text-primary sm:text-5xl lg:text-5xl">
              {properties?.nome ?? "Unidade de conservação"}
            </h1>
          </div>

          <UCProperties properties={properties ?? {}} />

          {content && (
            <section className="max-w-4xl pt-2">
              <div className="flex flex-col gap-4 font-serif text-lg leading-8 text-foreground/90">
                {content.paragraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>

              {content.reference && (
                <p className="mt-6 text-sm leading-6 text-foreground/75">
                  Para mais informacoes:{" "}
                  <a
                    href={content.reference.href}
                    target="_blank"
                    rel="noreferrer"
                    className="font-semibold text-primary hover:underline"
                  >
                    {content.reference.label}
                  </a>
                </p>
              )}
            </section>
          )}

          {unitImage && (
            <div className="relative aspect-video w-full overflow-hidden rounded-lg border border-primary/10 bg-surface shadow-sm">
              <Image
                src={unitImage.src}
                alt={unitImage.alt}
                fill
                sizes="(min-width: 1280px) 1216px, calc(100vw - 32px)"
                className="object-cover"
                priority
              />
            </div>
          )}

          <ConservationMapLoader enableFeatureNavigation={false} unitId={uc} />
        </section>
      </div>
    </main>
  );
}

const UCProperties = ({
  properties,
}: {
  properties: ConservationProperties;
}) => {
  return (
    <dl className="grid gap-3 text-sm text-foreground/85 sm:grid-cols-2 lg:grid-cols-4">
      <div className="rounded-lg border border-primary/10 bg-surface p-4">
        <dt className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-secondary">
          Tipo
        </dt>
        <dd className="mt-2 font-serif text-lg text-foreground uppercase">
          {properties?.tipo_unida ?? "Nao informado"}
        </dd>
      </div>

      <div className="rounded-lg border border-primary/10 bg-surface p-4">
        <dt className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-secondary">
          Administracao
        </dt>
        <dd className="mt-2 font-serif text-lg text-foreground uppercase">
          {properties?.administra ?? "Nao informado"}
        </dd>
      </div>

      <div className="rounded-lg border border-primary/10 bg-surface p-4">
        <dt className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-secondary">
          Superficie
        </dt>
        <dd className="mt-2 font-serif text-lg text-foreground uppercase">
          {properties?.superficie ?? "Nao informado"}
        </dd>
      </div>

      <div className="rounded-lg border border-primary/10 bg-surface p-4">
        <dt className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-secondary">
          Grupo
        </dt>
        <dd className="mt-2 font-serif text-lg text-foreground uppercase">
          {properties?.grupo_prot ?? "Nao informado"}
        </dd>
      </div>
    </dl>
  );
};
