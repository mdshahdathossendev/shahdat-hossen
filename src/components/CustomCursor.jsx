'use client';
import { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

// Each trail dot has different spring config → different lag
const TRAILS = [
  { stiffness: 600,  damping: 35, size: 6,  opacity: 0.5 },
  { stiffness: 300,  damping: 28, size: 5,  opacity: 0.35 },
  { stiffness: 150,  damping: 22, size: 4,  opacity: 0.2 },
];

function TrailDot({ x, y, size, opacity }) {
  return (
    <motion.div
      style={{ x, y }}
      className="pointer-events-none fixed top-0 left-0 z-[9998] rounded-full bg-gray-900 -translate-x-1/2 -translate-y-1/2"
      animate={{ width: size, height: size, opacity }}
      transition={{ duration: 0 }}
    />
  );
}

export default function CustomCursor() {
  const [isHovering, setIsHovering]   = useState(false);
  const [isClicking, setIsClicking]   = useState(false);
  const [isVisible,  setIsVisible]    = useState(false);
  const [isMobile,   setIsMobile]     = useState(false);

  const cursorX = useMotionValue(-200);
  const cursorY = useMotionValue(-200);

  // Main dot — instant
  const dotX = useSpring(cursorX, { stiffness: 3000, damping: 100 });
  const dotY = useSpring(cursorY, { stiffness: 3000, damping: 100 });

  // Outer ring — medium lag
  const ringX = useSpring(cursorX, { stiffness: 200, damping: 24 });
  const ringY = useSpring(cursorY, { stiffness: 200, damping: 24 });

  // 3 trailing dots with increasing lag
  const trail1X = useSpring(cursorX, { stiffness: TRAILS[0].stiffness, damping: TRAILS[0].damping });
  const trail1Y = useSpring(cursorY, { stiffness: TRAILS[0].stiffness, damping: TRAILS[0].damping });
  const trail2X = useSpring(cursorX, { stiffness: TRAILS[1].stiffness, damping: TRAILS[1].damping });
  const trail2Y = useSpring(cursorY, { stiffness: TRAILS[1].stiffness, damping: TRAILS[1].damping });
  const trail3X = useSpring(cursorX, { stiffness: TRAILS[2].stiffness, damping: TRAILS[2].damping });
  const trail3Y = useSpring(cursorY, { stiffness: TRAILS[2].stiffness, damping: TRAILS[2].damping });

  useEffect(() => {
    if (typeof window === 'undefined') return;
    if (window.matchMedia('(pointer: coarse)').matches) {
      setIsMobile(true);
      return;
    }

    document.documentElement.style.cursor = 'none';

    const onMove  = (e) => { cursorX.set(e.clientX); cursorY.set(e.clientY); setIsVisible(true); };
    const onLeave = () => setIsVisible(false);
    const onEnter = () => setIsVisible(true);
    const onDown  = () => setIsClicking(true);
    const onUp    = () => setIsClicking(false);
    const onOver  = (e) => { if (e.target.closest('a,button,[role="button"],input,textarea,select')) setIsHovering(true); };
    const onOut   = (e) => { if (e.target.closest('a,button,[role="button"],input,textarea,select')) setIsHovering(false); };

    window.addEventListener('mousemove', onMove);
    window.addEventListener('mousedown', onDown);
    window.addEventListener('mouseup',   onUp);
    window.addEventListener('mouseover', onOver);
    window.addEventListener('mouseout',  onOut);
    document.documentElement.addEventListener('mouseleave', onLeave);
    document.documentElement.addEventListener('mouseenter', onEnter);

    return () => {
      document.documentElement.style.cursor = '';
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('mousedown', onDown);
      window.removeEventListener('mouseup',   onUp);
      window.removeEventListener('mouseover', onOver);
      window.removeEventListener('mouseout',  onOut);
      document.documentElement.removeEventListener('mouseleave', onLeave);
      document.documentElement.removeEventListener('mouseenter', onEnter);
    };
  }, []);

  if (isMobile || !isVisible) return null;

  return (
    <>
      {/* ── 3 trailing dots (farthest lag first so they render under) ── */}
      <TrailDot x={trail3X} y={trail3Y} size={TRAILS[2].size} opacity={TRAILS[2].opacity} />
      <TrailDot x={trail2X} y={trail2Y} size={TRAILS[1].size} opacity={TRAILS[1].opacity} />
      <TrailDot x={trail1X} y={trail1Y} size={TRAILS[0].size} opacity={TRAILS[0].opacity} />

      {/* ── outer ring ── */}
      <motion.div
        style={{ x: ringX, y: ringY }}
        animate={{
          width:           isClicking ? 22 : isHovering ? 52 : 38,
          height:          isClicking ? 22 : isHovering ? 52 : 38,
          backgroundColor: isHovering ? 'rgba(17,24,39,0.07)' : 'transparent',
          borderColor:     isHovering ? '#111827' : '#9ca3af',
          borderWidth:     isHovering ? 2 : 1.5,
        }}
        transition={{ type: 'spring', stiffness: 200, damping: 22 }}
        className="pointer-events-none fixed top-0 left-0 z-[9999] rounded-full border -translate-x-1/2 -translate-y-1/2"
      />

      {/* ── main dot ── */}
      <motion.div
        style={{ x: dotX, y: dotY }}
        animate={{
          width:           isClicking ? 18 : isHovering ? 5  : 8,
          height:          isClicking ? 18 : isHovering ? 5  : 8,
          backgroundColor: isClicking ? '#6366f1' : '#111827',
          opacity:         isHovering ? 0.5 : 1,
        }}
        transition={{ type: 'spring', stiffness: 3000, damping: 100 }}
        className="pointer-events-none fixed top-0 left-0 z-[9999] rounded-full -translate-x-1/2 -translate-y-1/2"
      />
    </>
  );
}
