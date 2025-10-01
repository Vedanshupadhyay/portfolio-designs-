
import Image from 'next/image';
import Link from 'next/link';
import AnimatedSection from '../animated-section';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '../ui/card';
import { Badge } from '../ui/badge';
import { ArrowUpRight } from 'lucide-react';

const projects = [
  {
    title: 'Real-time Chat App',
    description: 'A web-based chat application that enables users to communicate in real-time through public and private channels, featuring typing indicators and online statuses.',
    image: 'https://thumbs.dreamstime.com/b/ai-replacing-jobs-illustration-ai-revolution-robot-coder-work-future-coding-robot-vs-human-replacement-295472944.jpg',
    imageHint: 'artificial intelligence',
    technologies: ['WebSocket', 'Java', 'React', 'Redis', 'Tailwind CSS'],
    link: 'https://conversa-ai-f0159c51.base44.app/',
  },
  {
    title: 'AI-Powered Customer Support Chatbot',
    description: 'A sophisticated chatbot designed to handle customer inquiries, resolve issues, and provide information, leveraging natural language processing to understand and respond to user needs effectively.',
    image: 'https://img.freepik.com/free-photo/glowing-lines-human-heart-3d-shape-dark-background-generative-ai_191095-1435.jpg',
    imageHint: 'AI chatbot',
    technologies: ['Python', 'TensorFlow', 'Flask', 'React'],
    link: '#',
  },
];

export default function Projects() {
  return (
    <AnimatedSection id="projects" className="py-24 sm:py-32">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl sm:text-4xl font-bold text-center mb-12">
          Featured Projects
        </h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <Link href={project.link || '#'} key={index} target="_blank" rel="noopener noreferrer" className="block">
              <Card 
                className="group overflow-hidden transition-all duration-300 hover:shadow-primary/20 hover:shadow-xl hover:-translate-y-1 h-full flex flex-col"
              >
                <CardContent className="p-0">
                  <div className="relative aspect-video">
                    <Image
                      src={project.image}
                      alt={project.title}
                      data-ai-hint={project.imageHint}
                      width={600}
                      height={400}
                      className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                    />
                  </div>
                </CardContent>
                <CardHeader className="flex-grow">
                  <CardTitle className="flex items-center justify-between">
                    {project.title}
                    <ArrowUpRight className="w-5 h-5 text-muted-foreground group-hover:text-primary transition-colors" />
                  </CardTitle>
                  <CardDescription>{project.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="flex flex-wrap gap-2">
                    {project.technologies.map((tech) => (
                      <Badge key={tech} variant="secondary">{tech}</Badge>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      </div>
    </AnimatedSection>
  );
}
