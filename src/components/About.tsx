import { motion } from 'framer-motion';
import { SpotlightCard } from '@/components/ui/spotlight-card';
import { SectionHeading } from '@/components/ui/section-heading';
import { Rocket, Brain, Users, Code2, Trophy } from 'lucide-react';
import { BentoGrid, type BentoItem } from '@/components/ui/bento-grid';

const pillars: BentoItem[] = [
  { title: 'Innovation Hub', description: 'Explore cutting-edge AI technologies and work on real-world projects with a team that ships.', icon: <Rocket className="w-5 h-5 text-neon-green" />, status: 'Build', tags: ['Projects', 'AI', 'ML'], colSpan: 2, hasPersistentHover: true },
  { title: 'Knowledge Sharing', description: 'Learn from industry experts, workshops, and collaborative study groups.', icon: <Brain className="w-5 h-5 text-electric-red" />, tags: ['Workshops', 'Mentors'] },
  { title: 'Community Building', description: 'Connect with like-minded peers and build lasting professional networks.', icon: <Users className="w-5 h-5 text-cyber-blue" />, tags: ['Network', 'Peers'] },
  { title: 'Hands-on Coding', description: 'From data wrangling to neural networks, we learn by building, breaking and iterating together.', icon: <Code2 className="w-5 h-5 text-neon-green" />, tags: ['Python', 'Deep Learning'], colSpan: 2 },
  { title: 'Hackathons & Contests', description: 'Compete, collaborate and showcase what you have built for the campus and beyond.', icon: <Trophy className="w-5 h-5 text-cyber-blue" />, tags: ['Compete', 'Showcase'] },
];


const About = () => (
  <section id="about" className="py-28 px-4 relative">
    <div className="max-w-6xl mx-auto relative z-10">
      <SectionHeading eyebrow="About Us" title="Where Curiosity Meets Code" />
      <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.7 }} className="mb-6">
        <SpotlightCard>
          <div className="p-8 md:p-12 grid md:grid-cols-3 gap-8 items-center">
            <h3 className="font-orbitron font-bold text-3xl text-gradient">Our Mission</h3>
            <div className="md:col-span-2 space-y-4 text-lg text-foreground/80 leading-relaxed">
              <p>PredAIction is the premier Artificial Intelligence and Machine Learning club at Techno Bengal Institute of Technology, Kolkata, dedicated to fostering innovation, learning, and collaboration in the rapidly evolving world of AI/ML.</p>
              <p>We believe in empowering students with cutting-edge knowledge, hands-on experience, and the skills needed to become tomorrow's AI pioneers and tech leaders.</p>
            </div>
          </div>
        </SpotlightCard>
      </motion.div>
      <BentoGrid items={pillars} />
    </div>
  </section>
);

export default About;
