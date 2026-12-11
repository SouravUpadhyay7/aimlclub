import NeuralHero from '@/components/ui/neural-hero';

const WHATSAPP_URL = 'https://chat.whatsapp.com/FSPTKCzn5g3BScg3LT55qm?mode=ems_copy_c';

const Hero = () => (
  <NeuralHero
    joinUrl={WHATSAPP_URL}
    onExplore={() => document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' })}
  />
);

export default Hero;
