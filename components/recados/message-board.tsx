"use client";

import { Paperclip } from "lucide-react";
import Image from "next/image";
import useSWR from "swr";

import { NewMessageDialog } from "@/components/recados/new-message-dialog";
import { cn } from "@/lib/utils";
import { listRecados, type NoteTone } from "@/lib/recados";

const RECADOS_KEY = ["recados"] as const;

const noteToneClasses: Record<NoteTone, string> = {
  sand: "bg-[#f3ecdd] border-[#e2d6c0]",
  linen: "bg-[#f4f0e8] border-[#ddd5c8]",
  stone: "bg-[#ece7dd] border-[#d7cfbf]",
  mist: "bg-[#e8ece8] border-[#d3dad4]",
};

const noteTapeClasses: Record<NoteTone, string> = {
  sand: "bg-[#e6dbc1]/80",
  linen: "bg-[#e8e0d0]/80",
  stone: "bg-[#ddd3c3]/80",
  mist: "bg-[#d8dfd9]/80",
};

function formatDateLabel(isoDate: string) {
  return new Intl.DateTimeFormat("pt-BR", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  }).format(new Date(isoDate));
}

export function MessageBoard() {
  const {
    data: notes,
    error,
    isLoading,
  } = useSWR(RECADOS_KEY, () => listRecados());

  return (
    <section className="flex flex-col gap-6">
      <section className="flex flex-col gap-4 px-1 pt-2 lg:flex-row lg:items-end lg:justify-between">
        <div className="flex flex-col gap-3">
          <h1 className="max-w-5xl font-heading text-3xl leading-[0.95] font-bold text-primary sm:text-5xl lg:text-5xl">
            Mural de recados
          </h1>
          <p className="max-w-3xl font-serif text-lg leading-7 text-foreground/90">
            Deixe uma mensagem e participe desse mural feito para guardar
            lembranças, carinho e um pouco dessa caminhada.
          </p>
        </div>

        <NewMessageDialog noteCount={notes?.length ?? 0} />
      </section>

      <div className="relative overflow-hidden rounded-[30px] border border-white/70 bg-[linear-gradient(180deg,rgba(255,255,255,0.92),rgba(249,251,248,0.95))] p-4 shadow-[0_24px_60px_rgba(40,97,129,0.08)] sm:p-6 lg:p-7">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(255,255,255,0.8),transparent_28%),linear-gradient(135deg,rgba(216,223,215,0.12),transparent_36%)]" />
        <div className="relative">
          {isLoading ? (
            <div className="flex min-h-90 items-center justify-center rounded-3xl border border-dashed border-primary/18 bg-[#fbfcfa]/80 px-6 py-10 text-center">
              <p className="font-serif text-lg leading-7 text-foreground/70">
                Carregando recados...
              </p>
            </div>
          ) : error ? (
            <div className="flex min-h-90 items-center justify-center rounded-3xl border border-dashed border-red-200 bg-red-50/80 px-6 py-10 text-center">
              <p className="max-w-xl font-serif text-lg leading-7 text-red-700">
                Nao foi possivel carregar os recados agora.
              </p>
            </div>
          ) : !notes || notes.length === 0 ? (
            <div className="flex min-h-90 flex-col items-center justify-center gap-4 rounded-3xl border border-dashed border-primary/18 bg-[#fbfcfa]/80 px-6 py-10 text-center">
              <div className="space-y-2">
                <p className="font-heading text-3xl font-normal text-primary">
                  Seja o primeiro a escrever um recado!
                </p>
                <p className="max-w-xl font-serif text-lg leading-7 text-foreground/70">
                  Abra o formulário e publique o primeiro recado. Sua mensagem
                  será salva e aparecerá para todos!
                </p>
              </div>
            </div>
          ) : (
            <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
              {notes.map((note, index) => (
                <article
                  key={note.id}
                  className={cn(
                    "relative min-h-56 break-inside-avoid border px-5 pb-5 pt-8 shadow-[0_18px_30px_rgba(67,70,52,0.08)] transition-transform duration-300 hover:-translate-y-1",
                    noteToneClasses[note.tone],
                    note.rotation,
                    index % 3 === 1 ? "md:mt-10" : "",
                    index % 3 === 2 ? "xl:mt-6" : "",
                  )}
                  style={{
                    clipPath:
                      "polygon(0 0, 100% 0, 100% 97%, 97% 100%, 0 100%)",
                  }}
                >
                  <div
                    className={cn(
                      "pointer-events-none absolute left-1/2 top-3 h-5 w-18 -translate-x-1/2 rotate-[-4deg] rounded-sm opacity-80 blur-[0.2px]",
                      noteTapeClasses[note.tone],
                      note.accentOffset,
                    )}
                  />
                  <div className="flex h-full flex-col justify-between gap-6">
                    {note.attachmentUrl ? (
                      <div className="relative overflow-hidden rounded-2xl border border-black/8 bg-white/50">
                        <Image
                          src={note.attachmentUrl}
                          alt={
                            note.attachmentName ||
                            `Foto enviada por ${note.author}`
                          }
                          width={720}
                          height={540}
                          className="h-48 w-full object-cover"
                        />
                      </div>
                    ) : null}

                    <p className="font-serif text-[1.55rem] leading-[1.18] text-ink">
                      {note.message}
                    </p>

                    <div className="space-y-2 border-t border-black/8 pt-4">
                      <div className="flex items-center justify-between gap-3 text-xs uppercase tracking-[0.22em] text-foreground/55">
                        <span className="truncate">{note.author}</span>
                        <span>{formatDateLabel(note.createdAt)}</span>
                      </div>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
