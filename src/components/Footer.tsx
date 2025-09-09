import { Github, Linkedin, Mail, Heart } from 'lucide-react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="py-12 px-6 border-t border-border/20">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="text-center md:text-left">
            <div className="text-xl font-bold glow-text mb-2">CodeCraft</div>
            <p className="text-muted-foreground text-sm">
              Exploring the cosmos of code, one project at a time.
            </p>
          </div>

          <div className="flex items-center gap-6">
            <a 
              href="#" 
              className="text-foreground/60 hover:text-primary transition-colors duration-300"
              aria-label="GitHub"
            >
              <Github className="w-5 h-5" />
            </a>
            <a 
              href="#" 
              className="text-foreground/60 hover:text-primary transition-colors duration-300"
              aria-label="LinkedIn"
            >
              <Linkedin className="w-5 h-5" />
            </a>
            <a 
              href="#" 
              className="text-foreground/60 hover:text-primary transition-colors duration-300"
              aria-label="Email"
            >
              <Mail className="w-5 h-5" />
            </a>
          </div>
        </div>

        <div className="mt-8 pt-8 border-t border-border/20 text-center">
          <p className="text-muted-foreground text-sm flex items-center justify-center gap-1">
            © {currentYear} Made with DOAA SOLTAN <Heart className="w-4 h-4 text-red-500" /> in the cosmos.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
