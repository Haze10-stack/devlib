import React from 'react';
import { Text } from './Text';
import { cn } from '@/lib/utils';
import { Twitter, Github, Linkedin, MapPin } from 'lucide-react';

const gridBg = `
  linear-gradient(to right, #d1d5db 1px, transparent 1px),
  linear-gradient(to bottom, #d1d5db 1px, transparent 1px)
`;

export const TeamMemberCard = ({
  name,
  role,
  image,
  bio,
  socialLinks = {},
  className,
  font,
  fontKey,
}) => {
  const textStyle = font
    ? fontKey === 'Impact'
      ? { fontFamily: font, letterSpacing: '0.12em' }
      : { fontFamily: font }
    : undefined;
  return (
    <div
      className={cn(
        'relative bg-white border-4 border-black rounded-lg shadow-[8px_8px_0_0_rgba(0,0,0,1)] p-6 overflow-hidden transition-all hover:shadow-[4px_4px_0_0_rgba(0,0,0,1)] hover:translate-x-[4px] hover:translate-y-[4px] w-full max-w-sm',
        className
      )}
      style={{
        backgroundImage: gridBg,
        backgroundSize: '20px 20px',
        backgroundPosition: '0 0',
      }}
    >
      <div className="absolute -top-4 -left-4 w-6 h-6 border-4 border-black bg-white rotate-45" />

      <div className="flex flex-col">
        {/* Image Section */}
        <div className="w-full aspect-square rounded-md border-4 border-black overflow-hidden mb-4 shadow-[6px_6px_0_0_rgba(0,0,0,1)] transition-all hover:shadow-[3px_3px_0_0_rgba(0,0,0,1)] hover:translate-x-[3px] hover:translate-y-[3px]">
          <img
            src={image}
            alt={name}
            className="w-full h-full object-cover"
            style={{ imageRendering: 'pixelated' }}
          />
        </div>

        {/* Text Section */}
        <div
          className="flex flex-col items-start text-left"
          style={textStyle}
        >
          <Text
            as="h3"
            className="text-3xl md:text-4xl font-black leading-none tracking-tight mb-1 text-black"
            style={textStyle}
          >
            {name}
          </Text>

          <Text
            as="p"
            className="text-base md:text-lg font-bold text-gray-700 mb-3"
            style={textStyle}
          >
            {role}
          </Text>

          {bio && (
            <p
              className="text-sm md:text-base text-gray-800 font-medium mb-4"
              style={textStyle}
            >
              {bio}
            </p>
          )}

          {/* Bottom Row */}
          <div className="flex items-center justify-between mt-2 w-full">
            {/* Location */}
            <div className="flex items-center gap-1 text-sm font-bold text-gray-700" style={textStyle}>
              <MapPin className="h-4 w-4 text-red-500" />
              <span>Pune</span>
            </div>

            {/* Social Links */}
            <div className="flex items-center gap-2">
              {socialLinks.twitter && (
                <a
                  href={socialLinks.twitter}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-center p-2 border-2 border-black bg-blue-400 shadow-[4px_4px_0_0_rgba(0,0,0,1)] transition-all hover:shadow-[2px_2px_0_0_rgba(0,0,0,1)] hover:translate-x-[2px] hover:translate-y-[2px] rounded"
                >
                  <Twitter className="h-4 w-4 text-white" />
                </a>
              )}

              {socialLinks.github && (
                <a
                  href={socialLinks.github}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-center p-2 border-2 border-black bg-gray-800 shadow-[4px_4px_0_0_rgba(0,0,0,1)] transition-all hover:shadow-[2px_2px_0_0_rgba(0,0,0,1)] hover:translate-x-[2px] hover:translate-y-[2px] rounded"
                >
                  <Github className="h-4 w-4 text-white" />
                </a>
              )}

              {socialLinks.linkedin && (
                <a
                  href={socialLinks.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-center p-2 border-2 border-black bg-blue-600 shadow-[4px_4px_0_0_rgba(0,0,0,1)] transition-all hover:shadow-[2px_2px_0_0_rgba(0,0,0,1)] hover:translate-x-[2px] hover:translate-y-[2px] rounded"
                >
                  <Linkedin className="h-4 w-4 text-white" />
                </a>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TeamMemberCard;
