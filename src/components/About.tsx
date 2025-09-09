import { Code, Rocket, Star, Zap } from 'lucide-react';

const About = () => {
  const stats = [
    { icon: Code, value: '50+', label: 'Projects Completed' },
    { icon: Rocket, value: '5+', label: 'Years Experience' },
    { icon: Star, value: '25+', label: 'Happy Clients' },
    { icon: Zap, value: '100%', label: 'Success Rate' },
  ];

  return (
    <section id="about" className="py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold mb-6 glow-text">
            About the <span className="nebula-gradient bg-clip-text text-transparent">Explorer</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            I'm a passionate developer who explores the infinite possibilities of code, 
            creating stellar digital experiences that reach beyond the ordinary.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center mb-16">
          <div className="space-y-6">
            <h3 className="text-2xl font-bold text-primary">My Journey Through the Digital Cosmos</h3>
            <p className="text-muted-foreground">
              With over 5 years of experience navigating the vast universe of web development, 
              I specialize in creating immersive digital experiences that captivate and inspire. 
              My expertise spans across modern frameworks, responsive design, and cutting-edge technologies.
            </p>
            <p className="text-muted-foreground">
              When I'm not coding, you'll find me exploring new technologies, contributing to open source projects, 
              or gazing at the stars for inspiration. I believe that great code, like the universe itself, 
              should be both beautiful and functional.
            </p>
          </div>

          <div className="glass-card rounded-2xl p-8">
            <h4 className="text-xl font-bold mb-6 text-center">Mission Statistics</h4>
            <div className="grid grid-cols-2 gap-6">
              {stats.map((stat, index) => (
                <div key={index} className="text-center space-y-2">
                  <div className="w-12 h-12 mx-auto rounded-full bg-primary/20 flex items-center justify-center glow-effect">
                    <stat.icon className="w-6 h-6 text-primary" />
                  </div>
                  <div className="text-2xl font-bold text-primary">{stat.value}</div>
                  <div className="text-sm text-muted-foreground">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
