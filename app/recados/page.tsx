import { Header } from "@/components/header";
import { MessageBoard } from "@/components/recados/message-board";

export default function RecadosPage() {
  return (
    <main className="min-h-screen bg-background text-foreground">
      <div className="mx-auto flex w-full max-w-7xl flex-col gap-8 px-4 pb-6 pt-6 sm:px-6 lg:px-10 lg:pb-16 lg:pt-8">
        <Header />

        <MessageBoard />
      </div>
    </main>
  );
}
