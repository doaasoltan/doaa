import { Button } from '@/components/ui/button';
import { ExternalLink, Github, ArrowRight } from 'lucide-react';
import projectCosmic from '@/assets/project-cosmic.jpg';
import projectWeb from '@/assets/project-web.jpg';
import projectMobile from '@/assets/project-mobile.jpg';

const Projects = () => {
  const projects = [
    {
      title: 'Cosmic Dashboard',
      description: 'A space-themed analytics dashboard with real-time data visualization and interactive cosmic elements.',
      image: projectCosmic,
      technologies: ['React', 'TypeScript', 'D3.js', 'Node.js'],
      links: {
        demo: '#',
        github: '#'
      }
    },
    {
      title: 'Stellar Web Platform',
      description: 'Modern e-commerce platform with advanced filtering, payment integration, and stellar user experience.',
      image: projectWeb,
      technologies: ['Next.js', 'Stripe', 'PostgreSQL', 'Tailwind'],
      links: {
        demo: '#',
        github: '#'
      }
    },
    {
      title: 'Nebula Mobile App',
      description: 'Cross-platform mobile application for space exploration with AR features and real-time updates.',
      image: projectMobile,
      technologies: ['React Native', 'TypeScript', 'Firebase', 'AR'],
      links: {
        demo: '#',
        github: '#'
      }
    }
  ];

  return (
    <section id="projects" className="py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold mb-6 glow-text">
            Featured <span className="nebula-gradient bg-clip-text text-transparent">Missions</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Explore some of my latest projects and digital expeditions across the cosmos of code.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 xl:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <div key={index} className="glass-card rounded-2xl overflow-hidden group hover:scale-105 transition-all duration-500 floating-animation"
                 style={{ animationDelay: `${index * 0.3}s` }}>
              <div className="relative overflow-hidden">
                <img 
                  src={project.image} 
                  alt={project.title}
                  className="w-full h-48 object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-space-dark/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <div className="absolute top-4 right-4 flex gap-2">
                  <Button size="icon" variant="secondary" asChild className="opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <a href={project.links.demo} target="_blank" rel="noopener noreferrer">
                      <ExternalLink className="w-4 h-4" />
                    </a>
                  </Button>
                  <Button size="icon" variant="secondary" asChild className="opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <a href={project.links.github} target="_blank" rel="noopener noreferrer">
                      <Github className="w-4 h-4" />
                    </a>
                  </Button>
                </div>
              </div>
              
              <div className="p-6 space-y-4">
                <h3 className="text-xl font-bold text-primary">{project.title}</h3>
                <p className="text-muted-foreground text-sm">{project.description}</p>
                
                <div className="flex flex-wrap gap-2">
                  {project.technologies.map((tech, techIndex) => (
                    <span key={techIndex} className="px-2 py-1 text-xs bg-primary/20 text-primary rounded-full">
                      {tech}
                    </span>
                  ))}
                </div>
                
                <div className="flex items-center justify-between pt-4">
                  <Button variant="ghost" size="sm" asChild>
                    <a href={project.links.demo} target="_blank" rel="noopener noreferrer">
                      View Project
                      <ArrowRight className="w-4 h-4 ml-2" />
                    </a>
                  </Button>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <Button variant="outline" size="lg">
            View All Projects
            <ArrowRight className="w-5 h-5 ml-2" />
          </Button>
        </div>
      </div>
    </section>
  );
};

export default Projects;