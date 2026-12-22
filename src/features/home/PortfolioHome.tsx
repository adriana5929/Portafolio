import { Code2, GraduationCap } from "lucide-react";
import { Entrance } from "@/components/motion/Entrance";

export function PortfolioHome() {
  return (
    <main className="mx-auto flex min-h-screen max-w-5xl flex-col px-6 py-8 sm:px-10">
      <header className="flex items-center gap-3 border-b border-slate-700/60 pb-6">
        <Code2 className="text-accent" size={26} aria-hidden="true" />
        <span className="font-semibold tracking-wide">Portafolio personal</span>
      </header>
      <Entrance>
        <section className="flex flex-1 flex-col justify-center py-24">
          <div className="mb-6 flex items-center gap-2 text-sm font-medium text-accent">
            <GraduationCap size={20} aria-hidden="true" />
            Ingeniería de Sistemas
          </div>
          <h1 className="max-w-3xl text-4xl font-bold tracking-tight sm:text-6xl">
            Portafolio académico y profesional
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-slate-300">
            Un espacio para presentar proyectos, conocimientos y mi trayectoria en tecnología.
          </p>
        </section>
      </Entrance>
      <footer className="border-t border-slate-700/60 pt-6 text-sm text-slate-400">
        Portafolio de Ingeniería de Sistemas
      </footer>
    </main>
  );
}