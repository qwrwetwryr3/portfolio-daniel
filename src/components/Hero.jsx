export default function Hero() {
  return (
    <section className="min-h-screen flex items-center pt-20">
      <div className="max-w-6xl mx-auto px-6">

        <div className="grid md:grid-cols-2 gap-12 items-center">

          {/* Texto */}
          <div>
            <h1 className="text-5xl md:text-6xl font-bold mb-4">
              Daniel Martínez Curilén
            </h1>

            <h2 className="text-2xl text-blue-400 mb-6">
              Front End Developer | QA Assistant
            </h2>

            <p className="text-gray-300 mb-8">
              Ingeniero Civil Informático con experiencia en
              desarrollo web y aseguramiento
              de calidad de software.
            </p>

            <div className="flex flex-wrap gap-4">
              <a
                href="#projects"
                className="bg-blue-600 hover:bg-blue-700 px-6 py-3 rounded-lg"
              >
                Ver Proyectos
              </a>

              <a
                href="https://www.linkedin.com/in/daniel-martinez-644714120/"
                target="_blank"
                rel="noopener noreferrer"
                className="border border-blue-500 text-blue-400 px-6 py-3 rounded-lg hover:bg-blue-500 hover:text-white transition"
              >
                LinkedIn
              </a>
            </div>
          </div>

          {/* Foto */}
          <div className="flex justify-center">
            <img
              src="profile.jpg"
              alt="Daniel Martínez"
              className="
    w-72
    h-72
    rounded-full
    object-cover
    object-top
    border-4
    border-blue-500
  "
            />
          </div>

        </div>
      </div>
    </section>
  );
}