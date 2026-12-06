const skills = [
  "HTML",
  "CSS",
  "JavaScript",
  "React",
  "Node.js",
  "Express",
  "SQL",
  "Git",
  "GitHub",
  "GitLab",
  "Docker",
  "Jira",
  "BrowserStack",
  "QA Testing"
];

export default function Skills() {
  return (
    <section id="skills" className="py-20 bg-slate-800">
      <div className="max-w-6xl mx-auto px-6">

        <h2 className="text-4xl font-bold mb-8">
          Tecnologías
        </h2>

        <div className="grid md:grid-cols-4 gap-4">
          {skills.map(skill => (
            <div
              key={skill}
              className="bg-slate-700 p-4 rounded-lg text-center"
            >
              {skill}
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}