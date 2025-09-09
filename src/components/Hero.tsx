import { Button } from '@/components/ui/button';
import { ArrowDown, Github, Linkedin, Mail, Download } from 'lucide-react';
import heroImage from '@/assets/hero-space-dev.jpg';
import CVDownload from './CVDownload';

const Hero = () => {
  const { downloadCV } = CVDownload();
  
  return (
    <section id="home" className="min-h-screen flex items-center justify-center px-6 pt-24">
      <div className="max-w-6xl mx-auto grid lg:grid-cols-2 gap-12 items-center">
        {/* Text Content */}
        <div className="space-y-8">
          <div className="space-y-4">
            <div className="text-primary text-lg font-medium tracking-wider">
              WELCOME TO THE COSMOS OF DOAA SOLTAN
            </div>
            <h1 className="text-5xl lg:text-7xl font-bold glow-text">
              SPACE
              <br />
              <span className="nebula-gradient bg-clip-text text-transparent">
                DEVELOPER
              </span>
            </h1>
            <p className="text-xl text-muted-foreground max-w-xl">
              Crafting digital experiences across the universe. 
              Full-stack developer specializing in modern web technologies 
              and cosmic-level user interfaces.
            </p>
          </div>

          <div className="flex flex-wrap gap-4">
            <Button variant="space" size="lg" className="glow-effect" onClick={downloadCV}>
              <Download className="w-5 h-5 mr-2" />
              Download CV
            </Button>
            <Button variant="outline" size="lg">
              View Projects
            </Button>
          </div>

          <div className="flex items-center gap-6">
            <a href="#" className="text-foreground/60 hover:text-primary transition-colors duration-300">
              <Github className="w-6 h-6" />
            </a>
            <a href="#" className="text-foreground/60 hover:text-primary transition-colors duration-300">
              <Linkedin className="w-6 h-6" />
            </a>
            <a href="#" className="text-foreground/60 hover:text-primary transition-colors duration-300">
              <Mail className="w-6 h-6" />
            </a>
          </div>
        </div>

        {/* Hero Image */}
        <div className="relative">
          <div className="glass-card rounded-3xl overflow-hidden floating-animation">
            <img 
              src={heroImage} 
              alt="Space Developer Workspace"
              className="w-full h-auto object-cover"
            />
          </div>
          <div className="absolute -inset-4 nebula-gradient rounded-3xl opacity-20 blur-xl -z-10"></div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2">
        <div className="flex flex-col items-center gap-2 animate-bounce">
          <span className="text-sm text-muted-foreground">SCROLL</span>
          <ArrowDown className="w-5 h-5 text-primary" />
        </div>
      </div>
    </section>
  );
};

export default Hero;
