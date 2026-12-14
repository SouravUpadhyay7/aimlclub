import { useEffect, useRef, useState } from 'react';
import { Button } from '@/components/ui/button';
import { Calendar, Clock, Users, MapPin, User, CalendarClock } from 'lucide-react';
import { motion } from 'framer-motion';
import { SpotlightCard } from '@/components/ui/spotlight-card';
import FeaturedEvent from '@/components/FeaturedEvent';
import { SectionHeading } from '@/components/ui/section-heading';



interface Event {
  id: string;
  title: string;
  description: string;
  date: string;
  time: string;
  teacher: string;
  location: string;
  image?: string; // Base64 encoded image or URL
  createdAt: string;
}

const UpcomingEvents = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [adminEvents, setAdminEvents] = useState<Event[]>([]);
  const sectionRef = useRef(null);

  // Static fallback events (shown when no admin events exist)
  const staticEvents: any[] = [
/*  {
    id: "static-1",
    title: "FrostyCode – Python Coding Workshop",
    description:
      "Beginner-friendly Python coding workshop by PredAIction (AI & ML Club of TBIT). Learn Python basics, problem-solving, Google Colab hands-on, and an introduction to ML libraries. Includes quizzes, HackerRank practice, prizes, and e-certificate.",
    date: "January 2026",
    time: "2:00 PM – 4:00 PM",
    teacher: "PredAIction Team",
    location: "BIT Main Building",
    attendees: "Open for Beginners",
    level: "Beginner",
    slug: "frostycode-python-workshop",
    image: frostyCodeImg
  },*/
];


  // Load admin events from localStorage
  useEffect(() => {
    const savedEvents = localStorage.getItem('tbit_events');
    if (savedEvents) {
      setAdminEvents(JSON.parse(savedEvents));
    }
  }, []);

  // Combine admin events with static events (admin events take priority)
  const allEvents = adminEvents.length > 0 ? adminEvents : staticEvents;

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsVisible(true);
          }
        });
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const handleExploreEvent = (slug: string) => {
    // Navigate to the event detail page
    window.location.href = `/events/${slug}`;
  };

  return (
    <section id="events" ref={sectionRef} className="py-28 px-4 relative">
      <div className="max-w-6xl mx-auto relative z-10">
        <SectionHeading eyebrow="What's Next" title="Upcoming Events" subtitle="Free sessions you can walk into. Here is what is coming up next." />

        {allEvents.length === 0 ? (
          <FeaturedEvent />
        ) : (
          <div className="grid md:grid-cols-3 gap-6">
            {allEvents.map((event: any, index: number) => (
              <motion.div key={event.id} initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, delay: index * 0.1 }}>
                <SpotlightCard className="h-full">
                  <div className="p-6 flex flex-col h-full">
                    {event.image && (
                      <div className="relative mb-4 rounded-2xl overflow-hidden">
                        <img src={event.image} alt={event.title} className="w-full h-48 object-cover transition-transform duration-500 group-hover:scale-110" />
                        {event.level && (
                          <span className="absolute top-3 left-3 px-3 py-1 bg-black/60 text-neon-green border border-neon-green/30 rounded-full text-xs font-jetbrains backdrop-blur">{event.level}</span>
                        )}
                      </div>
                    )}
                    <h3 className="text-xl font-orbitron font-bold text-gradient mb-3">{event.title}</h3>
                    <p className="text-foreground/75 mb-5 leading-relaxed text-sm flex-1">{event.description}</p>
                    <div className="space-y-2 mb-6 text-sm">
                      <div className="flex items-center text-cyber-blue"><Calendar className="w-4 h-4 mr-2" />{event.date.includes('-') ? new Date(event.date).toLocaleDateString() : event.date}</div>
                      <div className="flex items-center text-neon-green"><Clock className="w-4 h-4 mr-2" />{event.time.includes(':') && event.time.length === 5 ? new Date(`2000-01-01T${event.time}`).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) : event.time}</div>
                      {event.teacher && <div className="flex items-center text-cosmic-purple"><User className="w-4 h-4 mr-2" />{event.teacher}</div>}
                      {event.location && <div className="flex items-center text-electric-red"><MapPin className="w-4 h-4 mr-2" />{event.location}</div>}
                      {event.attendees && <div className="flex items-center text-electric-red"><Users className="w-4 h-4 mr-2" />{event.attendees}</div>}
                    </div>
                    <Button
                      onClick={() => (event.slug ? handleExploreEvent(event.slug) : alert('Event details coming soon!'))}
                      className="w-full bg-secondary border border-border text-foreground hover:bg-primary hover:text-white font-orbitron font-semibold transition-all"
                    >
                      {event.slug ? 'Explore Event' : 'View Details'}
                    </Button>
                  </div>
                </SpotlightCard>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

export default UpcomingEvents;
