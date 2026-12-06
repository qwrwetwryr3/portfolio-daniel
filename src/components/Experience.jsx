export default function Experience() {
  return (
    <section id="experience" className="py-20">

      <div className="max-w-5xl mx-auto px-6">

        <h2 className="text-4xl font-bold mb-12">
          Experiencia
        </h2>

        <div className="space-y-8">

          <div className="border-l-4 border-blue-500 pl-6">
            <h3 className="text-2xl font-semibold">
              Ionix SPA
            </h3>

            <p className="text-blue-400">
              Front End Developer & QA Assistant
            </p>

            <p className="text-gray-400">
              Abril 2024 - Enero 2025
            </p>

            <ul className="mt-4 list-disc pl-5">
              <li>Mejoras en sitios web corporativos.</li>
              <li>Implementación en producción.</li>
              <li>Testing funcional.</li>
              <li>Documentación de incidencias.</li>
              <li>Uso de Jira y BrowserStack.</li>
            </ul>
          </div>

          <div className="border-l-4 border-blue-500 pl-6">
            <h3 className="text-2xl font-semibold">
              Generation Chile
            </h3>

            <p className="text-blue-400">
              Full Stack Developer
            </p>

            <p className="text-gray-400">Diciembre 2023 - Febrero 2024</p>

            <ul className="mt-4 list-disc pl-5">
              <li>Desarrollo del MVP "Aca Estamos"</li>
              <li>Diseño de interfaces de usuario.</li>
              <li>Desarrollo de Back-End.</li>
              <li>Trabajo bajo metodologias agiles.</li>
              <li>Uso de Node.js, React y NextJS.</li>

            </ul>
          </div>

        </div>
      </div>
    </section>
  );
}