/*export default function Certifications() {
  const certs = [
    "DevOps Crash Course",
    "React.js",
    "Node.js",
    "SQL",
    "Docker",
    "TypeScript",
    "Full Stack JavaScript",
  ];

  return (
    <section className="py-20">

      <div className="max-w-6xl mx-auto px-6">

        <h2 className="text-4xl font-bold mb-8">
          Certificaciones
        </h2>

        <div className="grid md:grid-cols-3 gap-4">

          {certs.map(cert => (
            <div
              key={cert}
              className="bg-slate-700 p-4 rounded-lg"
            >
              {cert}
            </div>
          ))}

        </div>
      </div>
    </section>
  );
}*/

export default function Certifications() {
  return (
    <section id="certifications" className="py-20">
      <div className="max-w-4xl mx-auto px-6 text-center">

        <h2 className="text-4xl font-bold mb-6">
          Certificaciones
        </h2>

        <p className="text-gray-300 mb-8">
          Formación continua en desarrollo web, QA, IA y tecnologías modernas.
          Aquí podrás encontrar todas mis certificaciones y cursos completados.
        </p>

        <a
          href="https://drive.google.com/drive/folders/1qRz3PhGM5Xu_lw_ZyDfFrgylWkO6Zc8K?usp=sharing"
          target="_blank"
          rel="noopener noreferrer"
          className="
            inline-block
            bg-blue-600
            hover:bg-blue-700
            text-white
            font-semibold
            px-8
            py-4
            rounded-xl
            shadow-lg
            transition-all
            hover:scale-105
          "
        >
          📜 Todas mis certificaciones
        </a>

      </div>
    </section>
  );
}