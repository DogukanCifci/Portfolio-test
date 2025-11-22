import React from 'react';

const technologies = [
  "React", "Next.js", "TypeScript", "Node.js", "Python", "AWS", "Docker", "PostgreSQL", "GraphQL", "Firebase", "Tailwind",
  "React Native", "Figma", "Redis", "MongoDB", "Vue.js", "Angular", "Flutter", "Kubernetes", "Terraform"
];

const TechMarquee: React.FC = () => {
  return (
    <div className="w-full bg-dark-bg/50 border-y border-white/5 py-6 overflow-hidden relative">
      <div className="flex w-[200%] animate-marquee hover:[animation-play-state:paused]">
        {[0, 1].map((i) => (
          <div key={i} className="flex w-1/2 justify-around items-center min-w-max gap-12 px-6">
            {technologies.map((tech, index) => (
              <span
                key={`${i}-${index}`}
                className="text-gray-500 font-mono text-sm md:text-base uppercase tracking-widest hover:text-brand-400 transition-colors cursor-default whitespace-nowrap"
              >
                &lt;{tech} /&gt;
              </span>
            ))}
          </div>
        ))}
      </div>
      {/* Fade edges */}
      <div className="absolute inset-y-0 left-0 w-20 bg-gradient-to-r from-dark-bg to-transparent pointer-events-none"></div>
      <div className="absolute inset-y-0 right-0 w-20 bg-gradient-to-l from-dark-bg to-transparent pointer-events-none"></div>
    </div>
  );
};

export default TechMarquee;
