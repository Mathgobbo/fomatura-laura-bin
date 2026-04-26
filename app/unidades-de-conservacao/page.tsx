import { Header } from "@/components/header";
import { ConservationMapLoader } from "@/components/unidades-de-conservacao/conservation-map-loader";

export default function UnidadesDeConservacao() {
  return (
    <main className="min-h-screen bg-background text-foreground">
      <div className="mx-auto flex w-full max-w-7xl flex-col gap-8 px-4 pb-6 pt-6 sm:px-6 lg:px-10 lg:pb-16 lg:pt-8">
        <Header />

        <section className="flex flex-col gap-3 px-1 pt-2">
          <h1 className="max-w-5xl font-heading text-3xl leading-[0.95] font-bold text-primary sm:text-5xl lg:text-5xl">
            Unidades de conservação
          </h1>
          <p className="font-serif text-lg leading-7 text-foreground/90">
            Uma das atuações de uma engenheira sanitarista e ambiental, é na
            proteção de territórios de importância ecológica. Como forma de
            representar isso, cada vela de lembrança deste evento carrega o nome
            de uma importante Unidade de Conservação de Florianópolis.
            Selecionei aquelas que se situam próximas de lugares que convivi ao
            longo desta jornada.
          </p>
        </section>

        <ConservationMapLoader />
      </div>
    </main>
  );
}
