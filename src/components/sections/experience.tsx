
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
    role: 'Full Stack Developer Intern',
    company: 'Octanet',
    period: '2024',
    description: 'Developed and maintained full-stack web applications, contributing to both front-end and back-end development. Gained hands-on experience with modern web technologies and agile methodologies.',
    logo: 'https://picsum.photos/seed/octanet/40/40',
    alt: 'Octanet Logo'
  },
  {
    role: 'Java Developer Intern',
    company: 'Oasis Infobyte',
    period: '2023',
    description: 'Worked on Java-based projects, focusing on back-end development and API integration. Contributed to the development of robust and scalable software solutions.',
    logo: 'https://picsum.photos/seed/oasis/40/40',
    alt: 'Oasis Infobyte Logo'
  },
];

export default function Experience() {
  return (
    <AnimatedSection id="experience" className="py-24 sm:py-32 bg-muted/20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl sm:text-4xl font-bold text-center mb-12">
          Experience
        </h2>
        <div className="relative max-w-3xl mx-auto">
          <div className="absolute left-1/2 transform -translate-x-1/2 h-full w-0.5 bg-border"></div>
          {experiences.map((exp, index) => (
            <div key={index} className="relative mb-12">
              <div className="flex items-center">
                <div className="flex-1">
                  {index % 2 === 0 ? (
                    <Card className="transition-all duration-300 hover:shadow-primary/20 hover:shadow-xl hover:-translate-y-1 mr-8">
                      <CardHeader>
                        <div className="flex items-start justify-between">
                          <div>
                            <CardTitle>{exp.role}</CardTitle>
                            <CardDescription className="mt-1">
                              {exp.company} &middot; {exp.period}
                            </CardDescription>
                          </div>
                          <div className="w-12 h-12 flex items-center justify-center rounded-full bg-white p-2 ml-4">
                             <Image src={exp.logo} alt={exp.alt} width={40} height={40} className="object-contain" />
                          </div>
                        </div>
                      </CardHeader>
                      <CardContent>
                        <p className="text-muted-foreground">{exp.description}</p>
                      </CardContent>
                    </Card>
                  ) : (
                    <div className="w-full"></div>
                  )}
                </div>

                <div className="absolute left-1/2 transform -translate-x-1/2 w-8 h-8 rounded-full bg-primary flex items-center justify-center">
                  <Briefcase className="w-4 h-4 text-primary-foreground" />
                </div>

                <div className="flex-1">
                  {index % 2 !== 0 ? (
                     <Card className="transition-all duration-300 hover:shadow-primary/20 hover:shadow-xl hover:-translate-y-1 ml-8">
                      <CardHeader>
                        <div className="flex items-start justify-between">
                          <div className="w-12 h-12 flex items-center justify-center rounded-full bg-white p-2 mr-4">
                             <Image src={exp.logo} alt={exp.alt} width={40} height={40} className="object-contain" />
                          </div>
                          <div className="text-right">
                            <CardTitle>{exp.role}</CardTitle>
                            <CardDescription className="mt-1">
                              {exp.company} &middot; {exp.period}
                            </CardDescription>
                          </div>
                        </div>
                      </CardHeader>
                      <CardContent className="text-right">
                        <p className="text-muted-foreground">{exp.description}</p>
                      </CardContent>
                    </Card>
                  ) : (
                    <div className="w-full"></div>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </AnimatedSection>
  );
}
