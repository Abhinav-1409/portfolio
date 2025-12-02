export function About() {
  const skills = [
    { category: "Backend", items: "Node.js, Express, GraphQL, JWT, Redis, PostgreSQL (Neon), MongoDB" },
    { category: "Frontend", items: "React, Tailwind CSS, Zustand" },
    { category: "Cloud & Infra", items: "AWS S3, CloudFront, EC2; Cloudflare Pages" },
    { category: "What I Ship", items: "Real-time messaging, media pipelines, scalable REST APIs" },
  ]

  return (
    <section id="about" className="py-24 px-6 lg:px-20">
      <div className="max-w-6xl mx-auto">
        <div className="flex items-center gap-4 mb-12">
          <h2 className="font-serif text-4xl md:text-5xl italic text-foreground">About</h2>
          <div className="h-px flex-1 bg-gradient-to-r from-primary/50 to-transparent" />
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          <div className="space-y-6">
            <p className="text-muted-foreground text-lg leading-relaxed">
              I am a B.Tech candidate in ECE at IIIT Bhagalpur building full-stack systems with emphasis on reliable
              backend architecture, real-time features, and clean frontend UX. I design REST/GraphQL APIs, implement
              authentication and media pipelines, and ship production features end-to-end.
            </p>
            <p className="text-muted-foreground text-lg leading-relaxed">
              Passionate about solving complex problems and building scalable solutions. Currently open to internships
              and SDE roles where I can contribute and grow.
            </p>
          </div>

          <div className="glass rounded-2xl p-6 space-y-4">
            {skills.map((skill) => (
              <div key={skill.category} className="space-y-2">
                <h4 className="text-primary font-semibold text-sm uppercase tracking-wider">{skill.category}</h4>
                <p className="text-muted-foreground">{skill.items}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
