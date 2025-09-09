import { Badge } from '@/components/ui/badge';

const Skills = () => {
  const skillCategories = [
    {
      title: 'Frontend Technologies',
      skills: ['React', 'TypeScript', 'Next.js', 'Vue.js', 'Tailwind CSS', 'SCSS', 'JavaScript ES6+']
    },
    {
      title: 'Backend Technologies',
      skills: ['Node.js', 'Express.js', 'Python', 'PostgreSQL', 'MongoDB', 'Redis', 'GraphQL']
    },
    {
      title: 'Development Tools',
      skills: ['Git', 'Docker', 'AWS', 'Vercel', 'Figma', 'Webpack', 'Vite']
    },
    {
      title: 'Specializations',
      skills: ['Responsive Design', 'API Development', 'Performance Optimization', 'SEO', 'Testing']
    }
  ];

  return (
    <section id="skills" className="py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold mb-6 glow-text">
            Tech <span className="nebula-gradient bg-clip-text text-transparent">Arsenal</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Tools and technologies I use to build amazing digital experiences across the cosmos.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {skillCategories.map((category, index) => (
            <div key={index} className="glass-card rounded-2xl p-8 floating-animation" 
                 style={{ animationDelay: `${index * 0.2}s` }}>
              <h3 className="text-xl font-bold mb-6 text-primary">{category.title}</h3>
              <div className="flex flex-wrap gap-3">
                {category.skills.map((skill, skillIndex) => (
                  <Badge 
                    key={skillIndex} 
                    variant="secondary" 
                    className="px-4 py-2 text-sm hover:bg-primary/20 hover:text-primary transition-colors duration-300 cursor-default"
                  >
                    {skill}
                  </Badge>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;