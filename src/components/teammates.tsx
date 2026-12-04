import { Linkedin, Code2, Cpu, Globe, Terminal } from 'lucide-react';
import './teammates.css';

interface Teammate {
  id: number;
  name: string;
  role: string;
  hackathon: string;
  desc: string;
  icon: React.ReactNode;
  linkedin: string;
}

const TeammatesCameraRoll = () => {
  const teammates: Teammate[] = [
    {
      id: 1,
      name: 'Akash Malasetty',
      role: 'SDE @sprinklr',
      hackathon: 'Teammate',
      desc: 'Cloud Expert.',
      icon: <Globe size={16} />,
      linkedin: 'https://www.linkedin.com/in/akash-malasetty-862588a4',
    },
    {
      id: 2,
      name: 'Chirag Manjeshwar',
      role: 'Graduate Student @ASU',
      hackathon: 'Teammate',
      desc: 'Master of all',
      icon: <Cpu size={16} />,
      linkedin: 'https://www.linkedin.com/in/chirumer',
    },
    {
      id: 3,
      name: 'Ayush Sharma',
      role: 'Data Scientist @Johnson & Johnson',
      hackathon: 'Teammate',
      desc: 'AI/ML expert',
      icon: <Code2 size={16} />,
      linkedin: 'https://www.linkedin.com/in/ayush-sharma-2666a1196',
    },
    {
      id: 4,
      name: 'Ninad Sonawane',
      role: 'AI retail @Oracle',
      hackathon: 'Teammate',
      desc: 'Blockchain Expert',
      icon: <Terminal size={16} />,
      linkedin: 'https://www.linkedin.com/in/ninadsonawanework/',
    },
    {
      id: 5,
      name: 'Pranshu Gupta',
      role: 'SWE @Hinge Health',
      hackathon: 'Teammate',
      desc: 'Full Stack Expert',
      icon: <Cpu size={16} />,
      linkedin: 'https://www.linkedin.com/in/pranshugupta01/',
    },
    {
      id: 6,
      name: 'Nayan Agarwalla',
      role: 'Engineering @Goldman Sachs',
      hackathon: 'Teammate',
      desc: 'Frontend Expert',
      icon: <Cpu size={16} />,
      linkedin: 'https://www.linkedin.com/in/nayan-agarwalla-1369521b0/',
    },
  ];

  return (
    <div className="teammates-section">
      <div className="container">
        <div className="teammates-header">
          <span className="section-eyebrow">Collaborators</span>
          <h2 className="teammates-main-title">Code Comrades</h2>
          <p className="section-description">
            The brilliant minds I've hacked, caffeinated, and shipped code with across various
            competitions.
          </p>
        </div>

        <div className="teammates-grid grid grid-3">
          {teammates.map((mate) => (
            <div key={mate.id} className="teammate-card bento-card">
              <div className="teammate-top">
                <div className="teammate-avatar">
                  {mate.name
                    .split(' ')
                    .map((n) => n[0])
                    .join('')}
                </div>

                <a
                  href={mate.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="teammate-linkedin"
                  aria-label={`${mate.name} on LinkedIn`}
                >
                  <Linkedin size={15} />
                </a>
              </div>

              <h3 className="teammate-name">{mate.name}</h3>
              <p className="teammate-role">{mate.role}</p>

              <div className="teammate-footer">
                <span className="teammate-desc">"{mate.desc}"</span>
                <span className="teammate-icon-tag">{mate.icon}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default TeammatesCameraRoll;
