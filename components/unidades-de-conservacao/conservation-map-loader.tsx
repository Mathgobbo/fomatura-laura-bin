"use client";

import dynamic from "next/dynamic";

type ConservationMapLoaderProps = {
  enableFeatureNavigation?: boolean;
  unitId?: string;
};

const ConservationMap = dynamic(
  () =>
    import("@/components/unidades-de-conservacao/conservation-map").then(
      (mod) => mod.ConservationMap,
    ),
  {
    ssr: false,
    loading: () => (
      <section className="px-1">
        <div className="grid min-h-105 place-items-center rounded-lg border border-primary/10 bg-surface text-sm font-medium text-foreground/70 shadow-sm sm:min-h-130">
          Carregando mapa...
        </div>
      </section>
    ),
  },
);

export function ConservationMapLoader(props: ConservationMapLoaderProps) {
  return <ConservationMap {...props} />;
}
