'use client';

import AnimatedSection from '../animated-section';
import { Mail, Linkedin, Github, Phone } from 'lucide-react';

export default function Contact() {
  return (
    <AnimatedSection id="contact" className="py-24 sm:py-32">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl sm:text-4xl font-bold text-center mb-4">Get In Touch</h2>
        <p className="max-w-2xl mx-auto text-center text-muted-foreground mb-12">
          Have a project in mind or just want to say hello? I'd love to hear from you. Here are the best ways to reach me.
        </p>

        <div className="flex justify-center items-center gap-8 flex-wrap">
          <a href="mailto:ru20567@gmail.com" className="flex items-center gap-3 text-muted-foreground hover:text-primary transition-colors text-lg">
            <Mail className="w-6 h-6" />
            <span>ru20567@gmail.com</span>
          </a>
          <a href="https://www.linkedin.com/in/vedansh-upadhyay-b8b17b326" target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 text-muted-foreground hover:text-primary transition-colors text-lg">
            <Linkedin className="w-6 h-6" />
            <span>LinkedIn</span>
          </a>
           <a href="https://github.com/Vedanshupadhyay" target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 text-muted-foreground hover:text-primary transition-colors text-lg">
            <Github className="w-6 h-6" />
            <span>GitHub</span>
          </a>
           <a href="tel:+918817603975" className="flex items-center gap-3 text-muted-foreground hover:text-primary transition-colors text-lg">
            <Phone className="w-6 h-6" />
            <span>+91 8817603975</span>
          </a>
        </div>
      </div>
    </AnimatedSection>
  );
}
