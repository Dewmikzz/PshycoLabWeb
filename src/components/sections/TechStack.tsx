'use client'

const technologies = {
  row1: [
    { name: 'React', icon: 'devicon-react-original', color: 'from-cyan-400 to-cyan-600', hoverColor: 'cyan' },
    { name: 'Next.js', icon: 'devicon-nextjs-plain', color: 'from-gray-700 to-gray-900', hoverColor: 'gray' },
    { name: 'TypeScript', icon: 'devicon-typescript-plain', color: 'from-blue-500 to-blue-700', hoverColor: 'blue' },
    { name: 'Vue.js', icon: 'devicon-vuejs-plain', color: 'from-green-400 to-emerald-600', hoverColor: 'green' },
    { name: 'Angular', icon: 'devicon-angular-plain', color: 'from-red-500 to-red-700', hoverColor: 'red' },
    { name: 'Tailwind', icon: 'devicon-tailwindcss-plain', color: 'from-cyan-300 to-blue-500', hoverColor: 'cyan' },
    { name: 'Flutter', icon: 'devicon-flutter-plain', color: 'from-sky-400 to-blue-600', hoverColor: 'sky' },
    { name: 'Kotlin', icon: 'devicon-kotlin-plain', color: 'from-purple-500 to-purple-700', hoverColor: 'purple' },
    { name: 'Swift', icon: 'devicon-swift-plain', color: 'from-orange-400 to-red-600', hoverColor: 'orange' },
  ],
  row2: [
    { name: 'Node.js', icon: 'devicon-nodejs-plain', color: 'from-green-500 to-green-700', hoverColor: 'green' },
    { name: 'Python', icon: 'devicon-python-plain', color: 'from-blue-400 to-yellow-500', hoverColor: 'blue' },
    { name: 'Go', icon: 'devicon-go-original-wordmark', color: 'from-cyan-500 to-blue-600', hoverColor: 'cyan' },
    { name: '.NET', icon: 'devicon-dotnetcore-plain', color: 'from-purple-500 to-indigo-700', hoverColor: 'purple' },
    { name: 'PostgreSQL', icon: 'devicon-postgresql-plain', color: 'from-blue-600 to-blue-800', hoverColor: 'blue' },
    { name: 'MongoDB', icon: 'devicon-mongodb-plain', color: 'from-green-500 to-green-700', hoverColor: 'green' },
    { name: 'AWS', icon: 'devicon-amazonwebservices-plain-wordmark', color: 'from-orange-400 to-orange-600', hoverColor: 'orange' },
    { name: 'Docker', icon: 'devicon-docker-plain', color: 'from-blue-500 to-cyan-600', hoverColor: 'blue' },
    { name: 'Kubernetes', icon: 'devicon-kubernetes-plain', color: 'from-blue-600 to-indigo-700', hoverColor: 'indigo' },
    { name: 'TensorFlow', icon: 'devicon-tensorflow-original', color: 'from-orange-400 to-amber-600', hoverColor: 'orange' },
  ],
}

export function TechStack() {
  return (
    <section id="tech-stack" className="relative overflow-hidden py-24 bg-background">
      <div className="relative container mx-auto px-4 mb-16">
        <div className="text-center">
          <h2 className="text-4xl md:text-6xl lg:text-7xl font-bold tracking-tighter leading-tight text-foreground mb-6">
            Technology{" "}
            <span className="bg-gradient-to-r from-primary via-blue-500 to-purple-500 bg-clip-text text-transparent">
              Partners
            </span>
            {" "}& Platforms
          </h2>
        </div>
      </div>

      <div className="relative space-y-10">
        {/* Row 1: Scroll Left */}
        <div className="relative overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]">
          <div className="flex gap-8 animate-scroll-left">
            {[...technologies.row1, ...technologies.row1].map((tech, idx) => (
              <TechItem key={`row1-${idx}`} {...tech} />
            ))}
          </div>
        </div>

        {/* Row 2: Scroll Right */}
        <div className="relative overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]">
          <div className="flex gap-8 animate-scroll-right">
            {[...technologies.row2, ...technologies.row2].map((tech, idx) => (
              <TechItem key={`row2-${idx}`} {...tech} />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

function TechItem({ name, icon, color, hoverColor }: { name: string; icon: string; color: string; hoverColor: string }) {
  return (
    <div className={`relative group`}>
      <div className="relative flex items-center gap-4 px-8 py-5 bg-background border border-border/40 rounded-2xl whitespace-nowrap transition-all group-hover:-translate-y-1 group-hover:shadow-lg">
        <i className={`${icon} text-4xl bg-gradient-to-r ${color} bg-clip-text text-transparent transition-all duration-300`}></i>
        <span className={`font-semibold text-base bg-gradient-to-r ${color} bg-clip-text text-transparent transition-all duration-300`}>
          {name}
        </span>
      </div>
    </div>
  )
}