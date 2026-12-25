import { useState } from 'react';
import { FLOATING_POEM_LANES, type FloatingPoemLane } from '../data/christmasContent';

function PoemLaneItem({ lane }: { lane: FloatingPoemLane }) {
  const [index, setIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);

  const poem = lane.poems[index];

  const handleEnter = () => {
    setIsHovered(true);
    setIndex((prev) => (prev + 1) % lane.poems.length);
  };

  const handleLeave = () => {
    setIsHovered(false);
  };

  const handleClick = () => {
    setIndex((prev) => (prev + 1) % lane.poems.length);
  };

  return (
    <div
      className="floating-poem-track pointer-events-none absolute left-0 will-change-transform"
      style={{
        top: lane.top,
        animation: `${lane.direction === 'right' ? 'poem-drift-right' : 'poem-drift-left'} ${lane.duration} linear ${lane.delay} infinite`,
        zIndex: isHovered ? 25 : 5,
      }}
    >
      <button
        type="button"
        onMouseEnter={handleEnter}
        onMouseLeave={handleLeave}
        onClick={handleClick}
        aria-label={`Poema flutuante: ${poem.title}. Passe o mouse para alternar.`}
        className="pointer-events-auto block max-w-[340px] sm:max-w-[400px] text-left cursor-pointer bg-transparent border-0 p-2 focus:outline-none focus-visible:opacity-90 transition-opacity duration-500 ease-out"
        style={{
          opacity: isHovered ? 0.92 : lane.baseOpacity,
        }}
      >
        <div
          key={poem.id}
          className={`animate-poem-enter font-[family-name:var(--font-display)] ${lane.sizeClass} leading-[1.45] text-[#2D4A36] ${
            poem.styleVariant === 'italic' ? 'italic' : 'not-italic'
          }`}
        >
          {poem.lines.map((line, i) => (
            <p key={i} className="whitespace-nowrap sm:whitespace-normal drop-shadow-[0_1px_0_rgba(247,242,232,0.75)]">
              {line}
            </p>
          ))}
        </div>
      </button>
    </div>
  );
}

export function FloatingPoems() {
  return (
    <div className="pointer-events-none fixed inset-0 overflow-hidden z-[5]" aria-label="Poemas flutuantes">
      {FLOATING_POEM_LANES.map((lane) => (
        <PoemLaneItem key={lane.id} lane={lane} />
      ))}
    </div>
  );
}
