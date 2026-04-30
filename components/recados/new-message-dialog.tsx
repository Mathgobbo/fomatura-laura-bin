"use client";

import * as React from "react";
import Image from "next/image";
import { Paperclip, Plus, Upload } from "lucide-react";
import { mutate } from "swr";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { Textarea } from "@/components/ui/textarea";
import { createRecado } from "@/lib/recados";

export type NewMessageValues = {
  author: string;
  message: string;
  attachmentName?: string;
  file?: File;
};

const initialDraft: NewMessageValues = {
  author: "",
  message: "",
  attachmentName: "",
};

type NewMessageDialogProps = {
  noteCount: number;
};

export function NewMessageDialog({ noteCount }: NewMessageDialogProps) {
  const [open, setOpen] = React.useState(false);
  const [draft, setDraft] = React.useState<NewMessageValues>(initialDraft);
  const [isSubmitting, setIsSubmitting] = React.useState(false);
  const [submitError, setSubmitError] = React.useState<string | null>(null);
  const [previewUrl, setPreviewUrl] = React.useState<string | null>(null);

  const hasRequiredFields =
    draft.author.trim().length > 0 && draft.message.trim().length > 0;

  function updateDraft<K extends keyof NewMessageValues>(
    key: K,
    value: NewMessageValues[K],
  ) {
    setDraft((current) => ({ ...current, [key]: value }));
  }

  function handleFileChange(event: React.ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    updateDraft("file", file);
    updateDraft("attachmentName", file?.name ?? "");
  }

  React.useEffect(() => {
    if (!draft.file) {
      setPreviewUrl(null);
      return;
    }

    const objectUrl = URL.createObjectURL(draft.file);
    setPreviewUrl(objectUrl);

    return () => {
      URL.revokeObjectURL(objectUrl);
    };
  }, [draft.file]);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!hasRequiredFields || isSubmitting) return;

    setIsSubmitting(true);
    setSubmitError(null);

    try {
      await createRecado(
        {
          author: draft.author.trim(),
          message: draft.message.trim(),
          file: draft.file,
        },
        noteCount,
      );

      await mutate(["recados"]);
      setDraft(initialDraft);
      setOpen(false);
    } catch {
      setSubmitError("Nao foi possivel publicar o recado. Tente novamente.");
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <div className="hidden shrink-0 lg:block">
        <DialogTrigger asChild>
          <Button className="rounded-full font-sans text-base font-medium tracking-normal">
            <Plus className="size-4" />
            Adicionar post-it
          </Button>
        </DialogTrigger>
      </div>

      <DialogTrigger asChild>
        <Button
          size="icon-lg"
          className="fixed right-5 bottom-5 z-40 rounded-full p-6 shadow-xl lg:hidden"
          aria-label="Adicionar post-it"
        >
          <Plus className="size-8" />
        </Button>
      </DialogTrigger>

      <DialogContent className="w-full max-w-[calc(100%-2rem)] max-h-[calc(100dvh-2rem)] overflow-x-hidden overflow-y-auto rounded-3xl border border-white/70 bg-[#fcfdfb] p-0 shadow-2xl shadow-primary/10 ring-1 ring-primary/10 sm:max-w-2xl xl:max-w-3xl">
        <form onSubmit={handleSubmit} className="flex flex-col">
          <DialogHeader className="gap-3 px-6 pt-6 sm:px-8 sm:pt-8">
            <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.24em] text-secondary">
              Novo recado
            </p>
            <DialogTitle className="font-heading text-3xl leading-none font-normal normal-case tracking-tight text-ink sm:text-4xl">
              Deixe sua mensagem
            </DialogTitle>
          </DialogHeader>

          <div className="grid gap-5 px-6 py-6 sm:px-8">
            <div className="grid gap-2 rounded-2xl bg-[#f3f7f6] px-5 py-4">
              <Label htmlFor="author" className="text-sm text-foreground/70">
                Seu nome
              </Label>
              <Input
                id="author"
                value={draft.author}
                onChange={(event) => updateDraft("author", event.target.value)}
                placeholder="Como voce quer assinar o recado?"
                className="h-11 border-b-[#b8c9d3] text-base text-foreground placeholder:text-foreground/40"
              />
            </div>

            <div className="grid gap-2 rounded-2xl bg-[#f3f7f6] px-5 py-4">
              <Label htmlFor="message" className="text-sm text-foreground/70">
                Recado
              </Label>
              <Textarea
                id="message"
                value={draft.message}
                onChange={(event) => updateDraft("message", event.target.value)}
                placeholder="Escreva seu recado aqui..."
                className="min-h-32 border-b-[#b8c9d3] text-base leading-7 text-foreground placeholder:text-foreground/40"
              />
            </div>

            <div className="grid gap-3">
              <Label className="text-sm text-foreground/70">
                Foto opcional
              </Label>
              <label
                htmlFor="attachment"
                className="flex cursor-pointer flex-col items-center justify-center gap-3 rounded-[22px] border-2 border-dashed border-[#bfd0d8] bg-[#f5faf8] px-5 py-8 text-center transition-colors hover:border-primary/45 hover:bg-[#f2f8f5]"
              >
                {previewUrl ? (
                  <div className="relative w-full max-w-sm overflow-hidden rounded-2xl border border-white/80 bg-white shadow-sm">
                    <Image
                      src={previewUrl}
                      alt={draft.attachmentName || "Preview da foto selecionada"}
                      width={720}
                      height={540}
                      unoptimized
                      className="h-48 w-full object-cover"
                    />
                  </div>
                ) : (
                  <span className="flex size-12 items-center justify-center rounded-full bg-white/90 text-primary shadow-sm">
                    <Upload className="size-5" />
                  </span>
                )}
                <span className="text-sm font-semibold text-primary">
                  {previewUrl ? "Trocar foto" : "Adicionar foto"}
                </span>
                <span className="max-w-xs text-sm leading-6 text-foreground/60">
                  {previewUrl
                    ? "Clique para selecionar outra imagem."
                    : "Arraste uma imagem aqui ou clique para selecionar."}
                </span>
                {draft.attachmentName ? (
                  <span className="inline-flex items-center gap-2 rounded-full bg-white px-3 py-1 text-xs font-medium text-foreground/75 shadow-sm">
                    <Paperclip className="size-3.5" />
                    {draft.attachmentName}
                  </span>
                ) : null}
              </label>
              <Input
                id="attachment"
                type="file"
                accept="image/*"
                onChange={handleFileChange}
                className="sr-only"
              />
            </div>

            {submitError ? (
              <p className="rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
                {submitError}
              </p>
            ) : null}
          </div>

          <Separator className="bg-primary/8" />

          <DialogFooter className="px-6 py-5 sm:px-8">
            <Button
              type="submit"
              disabled={!hasRequiredFields || isSubmitting}
              className="rounded-full bg-primary px-6 text-white shadow-lg shadow-primary/10 hover:bg-primary/92"
            >
              {isSubmitting ? "Publicando..." : "Publicar"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
