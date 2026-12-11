import { motion } from 'framer-motion';
import { CheckCircle2 } from 'lucide-react';
import { SpotlightCard } from '@/components/ui/spotlight-card';
import { SectionHeading } from '@/components/ui/section-heading';
import { Linkedin } from 'lucide-react';
import hodImage from '@/assets/members pic/HOD-removebg-preview.png';

const AcademicGuide = () => {

// HOD Information
const hod = {
  name: "Prof. (Dr.) Jyoti Sekhar Banerjee",
  role: "Associate Professor & HOD, CSE (AI & ML)",
  image: hodImage,
  skills: ["AI Research", "Machine Learning", "Academic Leadership"],
 description:"Dr. Jyoti Sekhar Banerjee is the Head of the CSE (AI & ML) Department at Techno Bengal Institute of Technology, Kolkata. He also serves as Professor-in-Charge of the R&D and Consultancy Cell and Nodal Officer of the IPR Cell. With over 21 years of teaching and research experience, he has worked as a Remote Researcher at Nottingham Trent University, UK, and is currently associated with international research groups in Greece and Malaysia. Dr. Banerjee is actively involved in professional bodies including ISTE, IETE, and CSI, where he holds leadership positions.",
  achievements: [
  "Ph.D. in Engineering",
  "21+ years of teaching & research experience",
  "Head of Department CSE (AI&ML), R&D & Consultancy Cell TBIT, Kolkata",
  "Nodal Officer, IPR Cell",
  "Adjunct Research Faculty, Lincoln University College Malaysia",
  "Remote Researcher, ITHACA Lab, University of Western Macedonia Greece",
  "Leadership roles in ISTE, IETE & CSI Vice Chief, CSI Kolkata 2025–27"
],

  linkedin: "https://www.linkedin.com/in/dr-jyoti-sekhar-banerjee-6b052718b/",
};


  return (
    <section id="academic-guide" className="py-28 px-4 relative">
      <div className="max-w-6xl mx-auto relative z-10">
        <SectionHeading eyebrow="Visionary Head" title="Our Academic Guide" subtitle="The mentor steering PredAIction from the Department of CSE (AI & ML)." />
        <motion.div initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.7 }}>
          <SpotlightCard>
            <div className="grid md:grid-cols-5 gap-0">
              <div className="md:col-span-2 relative flex items-end justify-center bg-gradient-to-br from-cyber-blue/25 via-transparent to-neon-green/15 min-h-[22rem]">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_80%,hsl(217_91%_60%/0.35),transparent_60%)]" />
                <img src={hod.image} alt={hod.name} className="relative h-96 w-auto object-contain drop-shadow-[0_0_40px_hsl(217_91%_60%/0.5)]" />
              </div>
              <div className="md:col-span-3 p-8 md:p-10">
                <h3 className="font-orbitron font-bold text-2xl md:text-3xl text-foreground">{hod.name}</h3>
                <p className="font-jetbrains text-neon-green mt-1 mb-5">{hod.role}</p>
                <p className="text-foreground/75 leading-relaxed mb-6">{hod.description}</p>
                <ul className="grid gap-2.5 mb-6">
                  {hod.achievements.map((a) => (
                    <li key={a} className="flex gap-3 text-sm text-foreground/85">
                      <CheckCircle2 className="h-5 w-5 shrink-0 text-cyber-blue" /> {a}
                    </li>
                  ))}
                </ul>
                <div className="flex flex-wrap items-center gap-2">
                  {hod.skills.map((sk) => (
                    <span key={sk} className="text-xs font-jetbrains px-3 py-1 rounded-full bg-neon-green/10 border border-neon-green/25 text-neon-green">{sk}</span>
                  ))}
                  <a href={hod.linkedin} target="_blank" rel="noopener noreferrer" className="ml-auto inline-flex items-center gap-2 text-sm font-jetbrains text-foreground/80 hover:text-cyber-blue">
                    <Linkedin className="h-4 w-4" /> LinkedIn
                  </a>
                </div>
              </div>
            </div>
          </SpotlightCard>
        </motion.div>
      </div>
    </section>
  );
};

export default AcademicGuide;
