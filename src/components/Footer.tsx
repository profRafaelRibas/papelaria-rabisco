import Link from "next/link";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="w-full bg-white border-t border-slate-100 py-8 px-4 sm:px-6 lg:px-8">
      {/* Container Principal */}
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-slate-400 text-center md:text-left">
        <p>&copy; {currentYear} Portfólio de projetos - Curso Técnico em Desenvolvimento de Sistemas - SENAI.</p>
        <p className="text-slate-300">Desenvolvido pelos alunos da turma de frontend.</p>
      </div>
    </footer>
  );
}
