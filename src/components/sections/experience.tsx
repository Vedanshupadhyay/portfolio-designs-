
import AnimatedSection from '../animated-section';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '../ui/card';
import { Briefcase } from 'lucide-react';
import Image from 'next/image';

const experiences = [
  {
    role: 'Google Student Ambassador',
    company: 'Google',
    period: '2023 - Present',
    description: 'Serving as a liaison between Google and my university. Responsible for organizing workshops, tech talks, and other events to foster a vibrant developer community on campus.',
    logo: 'https://www.google.com/images/branding/googlelogo/1x/googlelogo_color_272x92dp.png',
    alt: 'Google Logo'
  },
   {
    role: 'AI Skills House Ambassador',
    company: 'AI Skills House',
    period: '2024 - Present',
    description: 'Advocating for AI education and skill development. Helping to build a community of AI enthusiasts and learners through online and offline events.',
    logo: 'https://img.freepik.com/free-vector/robotic-artificial-intelligence-ai-chatbot-assistant-online-customer-support-technology_3482-9519.jpg',
    alt: 'AI Skills House Logo'
  },
];

export default function Experience() {
  return (
    <AnimatedSection id="experience" className="py-24 sm:py-32 bg-muted/20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl sm:text-4xl font-bold text-center mb-12">
          Experience
        </h2>
        <div className="max-w-3xl mx-auto grid gap-8">
          {experiences.map((exp, index) => (
            <Card key={index} className="transition-all duration-300 hover:shadow-primary/20 hover:shadow-xl hover:-translate-y-1">
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div>
                    <CardTitle>{exp.role}</CardTitle>
                    <CardDescription className="mt-1">
                      {exp.company} &middot; {exp.period}
                    </CardDescription>
                  </div>
                  <div className="w-12 h-12 flex items-center justify-center rounded-full bg-white p-2">
                     <Image src={exp.logo} alt={exp.alt} width={40} height={40} className="object-contain" />
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">{exp.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </AnimatedSection>
  );
}
