export default function Navbar() {
  return (
    <nav className="fixed top-0 w-full bg-slate-900 shadow-lg z-50 border-b border-slate-700">
      <div className="max-w-6xl mx-auto flex justify-between items-center px-6 py-4">

        <h1 className="text-xl font-bold text-blue-400">
          Daniel Martínez
        </h1>

        <div className="hidden md:flex items-center gap-10">
          <a href="#about" className="hover:text-blue-400 transition-colors">
            Sobre mí
          </a>

          <a href="#skills" className="hover:text-blue-400 transition-colors">
            Skills
          </a>

          <a href="#experience" className="hover:text-blue-400 transition-colors">
            Experiencia
          </a>

          <a href="#projects" className="hover:text-blue-400 transition-colors">
            Proyectos
          </a>

          <a href="#contact" className="hover:text-blue-400 transition-colors">
            Contacto
          </a>
        </div>

      </div>
    </nav>
  );
}