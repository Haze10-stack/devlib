import React from 'react';
import TeamMemberCard from '../../components/retroui/TeamMemberCard';

const sample = [
  {
    name: 'Asha Kumar',
    role: 'President',
    image: 'https://i.pravatar.cc/300?img=32',
    bio: 'Lead organizer and creative director of the club.',
    socialLinks: { twitter: '#', github: '#', linkedin: '#' },
  },
  {
    name: 'Rahul Sharma',
    role: 'Tech Lead',
    image: 'https://i.pravatar.cc/300?img=12',
    bio: 'Builds awesome web experiences and tools.',
    socialLinks: { twitter: '#', github: '#', linkedin: '#' },
  },
  {
    name: 'Neha Joshi',
    role: 'Design Head',
    image: 'https://i.pravatar.cc/300?img=45',
    bio: 'Responsible for visuals, branding and UI/UX.',
    socialLinks: { twitter: '#', github: '#', linkedin: '#' },
  },
  {
    name: 'Karan Patel',
    role: 'Outreach',
    image: 'https://i.pravatar.cc/300?img=18',
    bio: 'Community engagement and communications.',
    socialLinks: { twitter: '#', github: '#', linkedin: '#' },
  },
];

export const TeamTest = () => {
  const fontOptions = [
    'Akira Expanded',
    'Impact',
    'Grotesk',
    'Inter',
    'Orbitron',
    'Press Start 2P',
  ];

  const fontMap = {
    'Akira Expanded': '"Akira Expanded", Akronim, "Archivo Black", sans-serif',
    'Impact': 'Impact, Haettenschweiler, "Arial Black", sans-serif',
    'Grotesk': '"Space Grotesk", system-ui, sans-serif',
    'Inter': 'Inter, system-ui, sans-serif',
    'Orbitron': 'Orbitron, sans-serif',
    'Press Start 2P': '"Press Start 2P", cursive',
  };

  const [font, setFont] = React.useState(() => {
    return localStorage.getItem('teamTestFont') || 'Grotesk';
  });

  React.useEffect(() => {
    localStorage.setItem('teamTestFont', font);
  }, [font]);

  return (
    <div className="starry min-h-screen py-12 text-white">
      <div className="container mx-auto px-4">
        <h1 className="text-4xl font-head font-black text-white mb-6">Team Test</h1>

        <div className="mb-8 flex items-center gap-4">
          <label className="font-bold">Card Font:</label>
          <select
            value={font}
            onChange={(e) => setFont(e.target.value)}
            className="px-3 py-2 border-4 border-black rounded-lg bg-white text-black font-bold shadow-[8px_8px_0_0_rgba(0,0,0,1)] focus:outline-none"
          >
            {fontOptions.map((f) => (
              <option key={f} value={f}>{f}</option>
            ))}
          </select>
        </div>

        <div className="text-xs text-gray-300 mb-6">
          Akira Expanded is not bundled by default. Download it from <a className="underline" href="https://www.dafont.com/akira-expanded.font" target="_blank" rel="noreferrer">dafont.com</a> and place <span className="font-mono">akira-expanded.woff2</span> in <span className="font-mono">/public/fonts</span> to enable it.
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8 items-start">
          {sample.map((m) => (
            <TeamMemberCard key={m.name} name={m.name} role={m.role} image={m.image} bio={m.bio} socialLinks={m.socialLinks} font={fontMap[font]} fontKey={font} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default TeamTest;
