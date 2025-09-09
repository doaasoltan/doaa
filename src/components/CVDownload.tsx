import React from 'react';
import jsPDF from 'jspdf';

const CVDownload = () => {
  const downloadCV = () => {
    const cvData = {
      name: "DOAA SOLTAN",
      title: "Full Stack Web Developer",
      email: "doaasoltan1234@gmail.com",
      phone: "+2 1032671291",
      location: "Egypt",
      summary: "Passionate Full Stack Web Developer with 5+ years of experience creating innovative digital solutions. Specialized in modern web technologies, responsive design, and user-centric applications.",
      
      experience: [
        {
          title: "Senior Full Stack Developer",
          company: "Tech Innovation Hub",
          period: "2022 - Present",
          responsibilities: [
            "Led development of 15+ web applications using React, Node.js, and TypeScript",
            "Implemented responsive designs improving user engagement by 40%",
            "Collaborated with cross-functional teams to deliver projects on time",
            "Mentored junior developers and conducted code reviews"
          ]
        },
        {
          title: "Frontend Developer",
          company: "Digital Solutions Co.",
          period: "2020 - 2022",
          responsibilities: [
            "Developed interactive user interfaces using React and Vue.js",
            "Optimized application performance resulting in 30% faster load times",
            "Integrated RESTful APIs and managed state with Redux",
            "Maintained clean, scalable codebases following best practices"
          ]
        },
        {
          title: "Web Developer",
          company: "Creative Agency",
          period: "2019 - 2020",
          responsibilities: [
            "Built responsive websites using HTML5, CSS3, and JavaScript",
            "Created custom WordPress themes and plugins",
            "Collaborated with designers to implement pixel-perfect designs",
            "Ensured cross-browser compatibility and accessibility standards"
          ]
        }
      ],
      
      skills: {
        frontend: ["React", "TypeScript", "JavaScript", "HTML5", "CSS3", "Tailwind CSS", "Vue.js", "Next.js"],
        backend: ["Node.js", "Express.js", "Python", "PHP", "MongoDB", "PostgreSQL", "MySQL"],
        tools: ["Git", "Docker", "AWS", "Figma", "VS Code", "Webpack", "Vite"]
      },
      
      projects: [
        {
          name: "E-Commerce Platform",
          tech: "React, Node.js, MongoDB",
          description: "Full-featured e-commerce solution with payment integration and admin dashboard"
        },
        {
          name: "Task Management App",
          tech: "Vue.js, Express.js, PostgreSQL",
          description: "Collaborative task management tool with real-time updates"
        },
        {
          name: "Portfolio Website",
          tech: "React, TypeScript, Tailwind CSS",
          description: "Modern portfolio website with space-themed design and animations"
        }
      ],
      
      education: [
        {
          degree: "Bachelor's Degree in Computer Science",
          institution: "University of Technology",
          year: "2019"
        }
      ],
      
      languages: ["Arabic (Native)", "English (Fluent)"],
      
      certifications: [
        "AWS Certified Developer",
        "React Professional Certification",
        "Full Stack Web Development Certification"
      ]
    };

    // Create PDF
    const pdf = new jsPDF('p', 'mm', 'a4');
    const pageWidth = pdf.internal.pageSize.getWidth();
    const pageHeight = pdf.internal.pageSize.getHeight();
    const margin = 20;
    const lineHeight = 6;
    let yPosition = margin;

    // Helper function to add text with word wrapping
    const addText = (text: string, fontSize: number, isBold: boolean = false, color: string = '#000000') => {
      pdf.setFontSize(fontSize);
      pdf.setFont('helvetica', isBold ? 'bold' : 'normal');
      pdf.setTextColor(color);
      
      const maxWidth = pageWidth - (margin * 2);
      const lines = pdf.splitTextToSize(text, maxWidth);
      
      if (yPosition + (lines.length * lineHeight) > pageHeight - margin) {
        pdf.addPage();
        yPosition = margin;
      }
      
      pdf.text(lines, margin, yPosition);
      yPosition += lines.length * lineHeight + 2;
    };

    const addSection = (title: string) => {
      yPosition += 5;
      addText(title, 14, true, '#0f766e');
      yPosition += 3;
    };

    // Header
    pdf.setFillColor(47, 212, 191);
    pdf.rect(0, 0, pageWidth, 40, 'F');
    
    pdf.setTextColor(255, 255, 255);
    pdf.setFontSize(24);
    pdf.setFont('helvetica', 'bold');
    pdf.text(cvData.name, pageWidth / 2, 20, { align: 'center' });
    
    pdf.setFontSize(12);
    pdf.setFont('helvetica', 'normal');
    pdf.text(cvData.title, pageWidth / 2, 28, { align: 'center' });
    
    pdf.setFontSize(10);
    pdf.text(`${cvData.email} | ${cvData.phone} | ${cvData.location}`, pageWidth / 2, 35, { align: 'center' });
    
    yPosition = 50;

    // Professional Summary
    addSection('PROFESSIONAL SUMMARY');
    addText(cvData.summary, 10);

    // Work Experience
    addSection('WORK EXPERIENCE');
    cvData.experience.forEach((exp) => {
      addText(`${exp.title} - ${exp.company}`, 11, true);
      addText(exp.period, 9, false, '#666666');
      exp.responsibilities.forEach((resp) => {
        addText(`• ${resp}`, 9);
      });
      yPosition += 3;
    });

    // Technical Skills
    addSection('TECHNICAL SKILLS');
    addText('Frontend Technologies:', 10, true);
    addText(cvData.skills.frontend.join(', '), 9);
    yPosition += 2;
    
    addText('Backend & Database:', 10, true);
    addText(cvData.skills.backend.join(', '), 9);
    yPosition += 2;
    
    addText('Tools & Technologies:', 10, true);
    addText(cvData.skills.tools.join(', '), 9);

    // Key Projects
    addSection('KEY PROJECTS');
    cvData.projects.forEach((project) => {
      addText(project.name, 11, true);
      addText(`Technologies: ${project.tech}`, 9, false, '#666666');
      addText(project.description, 9);
      yPosition += 2;
    });

    // Education
    addSection('EDUCATION');
    cvData.education.forEach((edu) => {
      addText(`${edu.degree} - ${edu.institution} (${edu.year})`, 10);
    });

    // Languages
    addSection('LANGUAGES');
    addText(cvData.languages.join(', '), 10);

    // Certifications
    addSection('CERTIFICATIONS');
    cvData.certifications.forEach((cert) => {
      addText(`• ${cert}`, 9);
    });

    // Save the PDF
    pdf.save('DOAA_SOLTAN_CV.pdf');
  };

  return { downloadCV };
};

export default CVDownload;