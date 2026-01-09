import { useParams, Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Calendar, Clock, Users, MapPin, ArrowLeft } from 'lucide-react';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';

const EventDetail = () => {
  const { slug } = useParams<{ slug: string }>();

  // Sample event data - in a real app, this would come from an API or database
const eventData: Record<string, any> = {
  'frostycode-python-workshop': {
    title: 'FrostyCode – Python Coding Workshop',
    date: 'January 2026',
    time: '2:00 PM - 4:00 PM',
    location: 'BIT Main Building',
    attendees: 'Open for Beginners',
    level: 'Beginner',
    instructor: 'PredAIction Team (AI & ML Club, TBIT)',
    description: `FrostyCode is a beginner-friendly Python coding workshop organized by PredAIction, the official AI & ML club of TBIT. This session is designed for students starting from zero, focusing on Python fundamentals, problem-solving, and hands-on practice using Google Colab. Participants will also get an introduction to machine learning libraries along with quizzes, challenges, and exciting rewards.`,
    
    agenda: [
      { time: '2:00 PM - 2:15 PM', topic: 'Welcome & Introduction to FrostyCode' },
      { time: '2:15 PM - 2:45 PM', topic: 'Python Basics & Syntax' },
      { time: '2:45 PM - 3:15 PM', topic: 'Problem Solving & Logical Thinking' },
      { time: '3:15 PM - 3:30 PM', topic: 'Short Break & Quiz' },
      { time: '3:30 PM - 3:50 PM', topic: 'Google Colab Hands-On Practice' },
      { time: '3:50 PM - 4:00 PM', topic: 'Intro to ML Libraries & Closing' }
    ],

    prerequisites: [
      'No prior coding experience required',
      'Laptop or mobile device with internet access',
      'Google account for Colab',
      'Willingness to learn'
    ],

    outcomes: [
      'Understand Python fundamentals',
      'Develop logical problem-solving skills',
      'Get hands-on experience with Google Colab',
      'Introduction to machine learning libraries',
      'Earn an e-certificate and participate in quizzes & challenges'
    ]
  },
};


  const event = eventData[slug || ''] || eventData['frostycode-python-workshop'];

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navigation />
      
      {/* Hero Section */}
      <section className="pt-24 pb-12 px-4 hero-gradient">
        <div className="max-w-4xl mx-auto">
          <Link to="/" className="inline-flex items-center text-cyber-blue hover:text-neon-green transition-colors duration-200 mb-8">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Home
          </Link>
          
          <div className="text-center">
            <h1 className="text-4xl md:text-6xl font-orbitron font-bold neon-text mb-6">
              {event.title}
            </h1>
            <div className="flex flex-wrap justify-center gap-6 text-lg">
              <div className="flex items-center text-cyber-blue">
                <Calendar className="w-5 h-5 mr-2" />
                {event.date}
              </div>
              <div className="flex items-center text-neon-green">
                <Clock className="w-5 h-5 mr-2" />
                {event.time}
              </div>
              <div className="flex items-center text-electric-red">
                <MapPin className="w-5 h-5 mr-2" />
                {event.location}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Event Details */}
      <section className="py-16 px-4">
        <div className="max-w-4xl mx-auto">
          <div className="grid md:grid-cols-3 gap-12">
            {/* Main Content */}
            <div className="md:col-span-2 space-y-8">
              <div className="cyber-card p-8 rounded-2xl">
                <h2 className="text-3xl font-orbitron font-bold text-gradient mb-6">
                  About This Event
                </h2>
                <p className="text-lg text-foreground/90 leading-relaxed mb-6">
                  {event.description}
                </p>
              </div>

              {/* Agenda */}
              <div className="cyber-card p-8 rounded-2xl">
                <h3 className="text-2xl font-orbitron font-bold neon-green-text mb-6">
                  Event Agenda
                </h3>
                <div className="space-y-4">
                  {event.agenda.map((item: any, index: number) => (
                    <div key={index} className="flex items-start space-x-4 p-4 bg-dark-matter/50 rounded-lg">
                      <div className="text-cyber-blue font-mono font-semibold min-w-[120px]">
                        {item.time}
                      </div>
                      <div className="text-foreground/90">
                        {item.topic}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Learning Outcomes */}
              <div className="cyber-card p-8 rounded-2xl">
                <h3 className="text-2xl font-orbitron font-bold neon-red-text mb-6">
                  What You'll Learn
                </h3>
                <ul className="space-y-3">
                  {event.outcomes.map((outcome: string, index: number) => (
                    <li key={index} className="flex items-start space-x-3">
                      <div className="w-2 h-2 bg-electric-red rounded-full mt-2 animate-pulse" />
                      <span className="text-foreground/90">{outcome}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              {/* Event Info */}
              <div className="cyber-card p-6 rounded-2xl">
                <h3 className="text-xl font-orbitron font-bold text-gradient mb-4">
                  Event Details
                </h3>
                <div className="space-y-4">
                  <div className="flex items-center text-foreground/80">
                    <Users className="w-4 h-4 mr-3 text-cyber-blue" />
                    <span className="text-sm">{event.attendees}</span>
                  </div>
                  <div className="flex items-center text-foreground/80">
                    <span className="w-4 h-4 mr-3 text-neon-green">📚</span>
                    <span className="text-sm">{event.level}</span>
                  </div>
                  <div className="flex items-center text-foreground/80">
                    <span className="w-4 h-4 mr-3 text-electric-red">👨‍🏫</span>
                    <span className="text-sm">{event.instructor}</span>
                  </div>
                </div>
              </div>

              {/* Prerequisites */}
              <div className="cyber-card p-6 rounded-2xl">
                <h3 className="text-xl font-orbitron font-bold text-gradient mb-4">
                  Prerequisites
                </h3>
                <ul className="space-y-2">
                  {event.prerequisites.map((req: string, index: number) => (
                    <li key={index} className="flex items-start space-x-2">
                      <div className="w-1.5 h-1.5 bg-cyber-blue rounded-full mt-2" />
                      <span className="text-sm text-foreground/80">{req}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Register Button */}
              <div className="cyber-card p-6 rounded-2xl text-center">
                <Button 
                  className="w-full bg-cyber-blue hover:bg-cyber-blue/90 text-deep-space font-orbitron font-semibold py-3 rounded-xl glow-hover transition-all duration-300"
                  onClick={() => window.open('https://docs.google.com/forms/d/e/1FAIpQLSdsv22wZ4zll3FTScoBRRxoJeVCFmrgsiqGu_m1DIQ3nKkEZA/viewform', '_blank')}
                >
                  Register Now
                </Button>
                <p className="text-xs text-foreground/60 mt-3">
                  Registration closes 24 hours before the event
                </p>
              </div>

              
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default EventDetail;