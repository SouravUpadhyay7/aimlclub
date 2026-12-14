import Team01 from '@/components/ui/team-01';
import member1 from '@/assets/members pic/Abhinav.jpeg';

import member2 from '@/assets/members pic/sourav.jpeg';
import member3 from '@/assets/members pic/yash.png';
import member4 from '@/assets/members pic/nishi.jpeg';
import member5 from '@/assets/members pic/sk arin.jpg';




const CoreMembers = () => {



  const members = [
    {
      name: "Abhinav",
      role: "Club Lead",
      image: member1,
      skills: ["IoT", "Computer Vision", "Python"],
      description: "Leading the club with passion for AI research and innovation",
      year: "4th Year",
      linkedin: "https://www.linkedin.com/in/abhinavbit/" // Add actual LinkedIn URL
    },

    {
      name: "Sourav Upadhyay",
      role: "Tech Lead",
      image: member2,
      skills: ["Python", "Machine Learning", "NLP"],
      description: "Building AI solutions with Python, ML, and NLP.",
      year: "4th Year",
      linkedin: "https://www.linkedin.com/in/sourav-upadhyay-00a975276/" // Add actual LinkedIn URL
    },

      {
      name: "Yash Mohan",
      role: "Technical Support Coordinator",
      image: member3,
      skills: ["Content Strategy", "Technical Writing", "Python"],
  description: "Creating technical content, posts, and documentation for club activities.",
      year: "4th Year",
      linkedin: "https://www.linkedin.com/in/yash-mhn/" // Add actual LinkedIn URL
    },

    {
      name: "Nishi Kumari",
      role: "Technical Support Coordinator",
      image: member4,
       skills: ["Content Creation", "Social Media", "ML Basics"],
  description: "Managing content planning, social posts, and event promotions.",
      year: "4th Year",
      linkedin: "to be added" // Add actual LinkedIn URL
    },

    {
  name: "SK Arin",
  role: "Event Anchor & Outreach Coordinator",
  image: member5,
  skills: ["Public Speaking", "Event Hosting", "Python Basics"],
  description: "Primary anchor for club events, workshops, and sessions with strong communication and technical understanding.",
  year: "4th Year",
  linkedin: "To be added"
},

  ];

  return (
    <div id="members" className="relative px-4">
      <Team01
        badge="The Team"
        title="Meet the core team behind PredAIction"
        members={members.map((m) => ({ name: m.name, role: m.role, image: m.image, linkedin: m.linkedin }))}
      />
    </div>
  );
};

export default CoreMembers;
