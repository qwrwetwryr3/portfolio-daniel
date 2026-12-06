const projects = [
  {
    title: "GlobalMedic",
    description:
      "Sitio web responsive desarrollado para empresa del área salud.",
    link:
      "https://qwrwetwryr3.github.io/qwrwetwryr.github.io/",
  },
  {
    title: "Sitio del Clima",
    description:
      "Sitio web que muestra el clima de varios lugares utilizando Vue.js.",
    link:
      "https://qwrwetwryr3.github.io/app-clima-modulo6/#/",
  },
];

export default function Projects() {
  return (
    <section id="projects" className="py-20 bg-slate-800">

      <div className="max-w-6xl mx-auto px-6">

        <h2 className="text-4xl font-bold mb-10">
          Proyectos
        </h2>

        <div className="grid md:grid-cols-3 gap-8">

          {projects.map(project => (
            <div
              key={project.title}
              className="bg-slate-700 rounded-xl p-6"
            >
              <a
                href={project.link}
                target="_blank"
                rel="noopener noreferrer"
                className="block bg-slate-700 rounded-xl p-6 shadow-lg hover:scale-105 transition"
              >
                <h3 className="text-2xl mb-4">
                  {project.title}
                </h3>

                <p className="text-gray-300 mb-4">
                  {project.description}
                </p>
              </a>
            </div>
          ))}

        </div>

      </div>
    </section>
  );
}